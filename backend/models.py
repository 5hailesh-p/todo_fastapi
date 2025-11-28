from sqlalchemy import Column , Integer, String, Boolean, ForeignKey
from database import Base

class User(Base):
    __tablename__ =  "users"

    id =  Column(Integer, primary_key=True, index= True)
    username = Column(String, unique= True, index= True)
    email = Column(String, unique=True)
    hashed_password= Column(String)


class Todos(Base):
    __tablename__ =  "todos"

    id =  Column(Integer, primary_key= True, index= True)
    title= Column(String, nullable=False)
    desc= Column(String , nullable= False)
    status = Column(Boolean , default= False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable= False)