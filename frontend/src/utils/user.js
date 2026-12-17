// 仅供页面 <setup>函数使用

import {ref} from 'vue'
import { getUserInfo, setToken, setUserInfo } from '@/utils/auth.js'

// 将userInfo设置成响应式变量
const userInfo = ref(getUserInfo())

export function useUser(){

  function saveLogindata(data){
    setToken(data.token)
    setUserInfo(data.user)
  }

  function updateUser(user){
    setUserInfo(user)
    userInfo.value = data.user
  }

  function reloadUser(){
    userInfo.value = getUserInfo

  }

}





