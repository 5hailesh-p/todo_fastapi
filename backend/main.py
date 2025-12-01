from fastapi import FastAPI,Depends,HTTPException
from database import Base,engine,SessionLocal
from schemas import UserResponse, TodoResponse, TodoCreate,CreateUser,LoginRequest
from models import User,Todos
from utils import hash_password , verify_password
from auth import create_access_token,get_current_user
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session


app =  FastAPI()

# Base.metadata.create_all(bind= engine )

origins = [
    "http://localhost:5173/",
    "*"
]
app.add_middleware(
    CORSMiddleware,
    allow_origins= ["*"],      
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.post("/register", response_model = UserResponse )
def create_user(user:CreateUser,db : Session= Depends(get_db)):
    print("Received user:", user)
    existing = db.query(User).filter(User.email == user.email).first()
    if existing:
        raise HTTPException(status_code= 400, detail= "Email already exits")
    hashed = hash_password(user.password)
    new_user = User(
        username = user.username,
        email = user.email,
        hashed_password = hashed
        # hashed_password = user.password
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user




@app.get("/users")
def get_all_user( db: Session= Depends(get_db)):
    all_user = db.query(User).all()
    return all_user

@app.post("/login")
def login(request:LoginRequest ,db: Session= Depends(get_db)):
    user = db.query(User).filter(User.email== request.email).first()
    if not user:
        raise HTTPException(status_code= 400 , detail= "invalid Email")
    if not verify_password(request.password , user.hashed_password):
        raise HTTPException(status_code=400, detail= "Invalid Password")
    token=  create_access_token({"user_id":user.id})
    return {"access_token": token, "token_type":"bearer"}


@app.get("/verify_token/{token}")
def verify_token(token:str):
    get_current_user(token= token)
    return {'massage':'A Valid Token'}

# todos route

@app.get("/todos")
def get_todos(user_id: int = Depends(get_current_user), db: Session = Depends(get_db)):
    todos = db.query(Todos).filter(Todos.user_id == user_id).all()
    return todos


@app.post("/addtodos",response_model= TodoResponse)
def create_todo(todo:TodoCreate, db: Session = Depends(get_db), user_id: int= Depends(get_current_user)):
    new_todo = Todos(
        title = todo.title,
        desc = todo.desc,
        status = todo.status,
        user_id = user_id
    )
    db.add(new_todo)
    db.commit()
    db.refresh(new_todo)
    return new_todo



@app.delete("/todos/{id}")
def remove_todos(user_id: int = Depends(get_current_user),id:int = id, db: Session = Depends(get_db)):
    todo = db.query(Todos).filter(Todos.user_id == user_id , Todos.id == id).first()
    db.delete(todo)
    db.commit()
    return "deleted successfully"


