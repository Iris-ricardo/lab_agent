from fastapi.responses import JSONResponse
from fastapi import Request, HTTPException

from app.common.response import Response


class BusinessException(Exception):
    """自定义的业务异常"""
    def __init__(self, message: str, code: int = 500):
        self.message = message
        self.code = code
        super().__init__(message)

async def business_exception_handler(request: Request, exc: BusinessException):
    """自定义业务异常处理器"""
    return JSONResponse(
        status_code=200,    # 表示请求正常到达后端
        content=Response.error(code=exc.code, message=exc.message).model_dump())


async def http_exception_handler(request: Request, exc: HTTPException):
    """Http异常处理器"""
    return JSONResponse(
        status_code=exc.status_code,
        content=Response.error(code=exc.status_code, message=exc.detail).model_dump())

