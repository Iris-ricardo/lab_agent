from fastapi import FastAPI, HTTPException
from fastapi.exceptions import ValidationException, RequestValidationError
from sqlalchemy import true

from app.api import api

from app.database import Base, engine
from starlette.middleware.cors import CORSMiddleware

from app.common.exceptions import (
    BussinessException,
    bussiness_exception_handler,
    http_exception_handler,
    validation_exception_handler,
    global_exception_handler,
)

Base.metadata.create_all(bind=engine) #自动创建数据库

app = FastAPI()

origins = [
	"http://localhost:5173",
	"http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins, # 允许能够访问后端的前端源
    allow_credentials=true, # 允许携带头节点
    allow_methods=["*"],  # 允许所有的访问方法，例如get, post等接口
    allow_headers=["*"], # 允许所有的请求头(包含authrization7)
)

app.include_router(api) # 添加api.router

# 注册全局异常处理器
app.add_exception_handler(BussinessException, bussiness_exception_handler)
app.add_exception_handler(RequestValidationError, validation_exception_handler)
app.add_exception_handler(HTTPException, http_exception_handler)

# 全局异常处理，必须放到最后面
app.add_exception_handler(Exception, global_exception_handler)

@app.get("/")
def read_root():
    return {"message": "FastAPI工程测试正常"}