// 仅供页面setup函数使用  <script setup> <script>
import {ref} from 'vue'
import UserInfo from './UserInfo.vue'
import { getUserInfo, setToken, setUserInfo } from '@/utils/auth.js'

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
}

