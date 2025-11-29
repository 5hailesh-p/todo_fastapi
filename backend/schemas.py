from pydantic import BaseModel, Field 

class CreateUser(BaseModel):
    username: str
    email: str
    password: str = Field(..., min_length=6, max_length=72)


class UserResponse(BaseModel):
    id:int
    username:str
    email:str
    model_config = {
        "from_attribute": True
    }
    
class LoginRequest(BaseModel):
    email:str
    password:str


# todo models 

class TodoCreate(BaseModel):
    title:str
    desc:str | None = None
    status:bool = False
    

class TodoResponse(BaseModel):
    id: int
    title: str
    desc: str | None = None
    status: bool
    user_id: int

    class Config:
        from_attributes = True
