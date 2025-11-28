from datetime import datetime , timedelta
from jose import JWTError, jwt

from fastapi.security import OAuth2PasswordBearer
from fastapi import Depends , HTTPException, status




SECRET_KEY = "Alph@"
ALGO = "HS256"
ACCESS_TOKEN_EXPIRES_MIN = 60

def create_access_token(data:dict):
    to_encode = data.copy()
    expire = datetime.utcnow()+timedelta(minutes=ACCESS_TOKEN_EXPIRES_MIN)
    to_encode.update({"exp":expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGO)

oauth2_scheme =  OAuth2PasswordBearer(tokenUrl="/login")
def get_current_user(token:str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGO])
        user_id:int = payload.get("user_id")
        if user_id is None:
            raise HTTPException(status_code= 401, detail= "not authorized")
        return user_id
    except JWTError:
        raise HTTPException(status_code= 401, detail= "not authorized")
        






