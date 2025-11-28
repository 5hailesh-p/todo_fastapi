from fastapi import FastAPI
from database import Base,engine,SessionLocal





app =  FastAPI()

# Base.metadata.create_all(bind= engine )

def db_get():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()




@app.get("/")
def hello():
    return "hello this is wprking"