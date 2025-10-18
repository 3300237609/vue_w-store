<template>
  <div class="home-container">
    <h1>欢迎来到W-STORE首页</h1>
    <button @click="handleLogout" class="logout-btn">退出登录</button><br>
    <button @click="getWithToken('http://localhost/a')" class="logout-btn">测试</button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import {getWithToken} from '../api/request';
import axios from 'axios';
const router = useRouter();
// 退出登录功能
const handleLogout = () => {
  // 清除本地存储的JWT
  localStorage.removeItem('userInfo');
  //给后端发请求清除cookie
  const out =  axios.create({withCredentials:true}).post('http://localhost/logout');
  // 跳转到登录页
  router.push('/login');
};
</script>

<style scoped>
.home-container {
  padding: 2rem;
  text-align: center;
}

.logout-btn {
  padding: 0.5rem 1rem;
  background-color: #ff4444;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 1rem;
}

.logout-btn:hover {
  background-color: #cc0000;
}
</style>
