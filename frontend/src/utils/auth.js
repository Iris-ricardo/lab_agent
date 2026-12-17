// 存储 token, 用户信息, 获取token, 用户信息， 删除token, 用户信息的作用

const TOKEN_KEY = 'token'
const USER_KEY = 'userInfo'

// 获取token
export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

// 把登录接口的token保存到浏览器，刷新之后依旧可以继续使用之前的登录凭证
export function setToken(token) {
  return localStorage.setItem(TOKEN_KEY, token)
}

// 退出登录时移除
export function removeToken() {
  localStorage.removeItem(TOKEN_KEY)
}

export function getUserInfo() {
  const str = localStorage.getItem(USER_KEY)
  //判断字符串是否有值，没有值返回null
  return str ? JSON.parse(str) : null   // 如果键值对为空则返回空
}

// 注意userInfo返回的是对象，需要转换成字符串才能存储到浏览器里面
export function setUserInfo(userInfo) {
  return localStorage.setItem(USER_KEY, JSON.stringify(userInfo))
}

export function removeUserInfo() {
  localStorage.removeItem(USER_KEY)
}

//登出
export function logout(){
  removeToken()
  removeUserInfo()
}
