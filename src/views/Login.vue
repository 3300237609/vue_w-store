<template>
  <div class="login-container">
    <div class="login-card">
      <h2 class="login-title">W-STORE登录</h2>
      <form @submit.prevent="handleLogin" class="login-form">
        <div class="form-group">
          <label for="name">昵称</label>
          <input 
            type="text" 
            id="name" 
            v-model="name" 
            required
            placeholder="请输入昵称"
          >
        </div>
        <div class="form-group">
          <label for="password">密码</label>
          <input 
            type="password" 
            id="password" 
            v-model="password" 
            required
            placeholder="请输入密码"
          >
        </div>
        <button type="submit" class="login-btn">登录</button>
        <p v-if="errorMsg" class="error-message">{{ errorMsg }}</p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

const name = ref('');
const password = ref('');
const errorMsg = ref('');
const router = useRouter();

const handleLogin = async () => {
  try {
    // 清除之前的错误信息
    errorMsg.value = '';
    
    // 发送POST请求
    const response = await axios.create({ withCredentials: true // 关键：允许跨域携带Cookie
    })
    .post('http://localhost/login', {
      name: name.value,
      password: password.value
    });
    
    // 检查响应
    if (response.data.code === 1) {
      // 保存个人信息
      localStorage.setItem('userInfo', response.data.data);
      // 跳转到首页
      router.push('/home');
    } else {
      errorMsg.value = '登录失败，请检查用户名和密码';
    }
  } catch (error) {
    console.error('登录请求失败:', error);
    errorMsg.value = '网络错误，请稍后重试';
  }
};
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f5f5f5;
}

.login-card {
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
}

.login-title {
  text-align: center;
  margin-bottom: 1.5rem;
  color: #333;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-size: 0.9rem;
  color: #555;
}

.form-group input {
  padding: 0.8rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.form-group input:focus {
  outline: none;
  border-color: #42b983;
}

.login-btn {
  padding: 0.8rem;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s;
}

.login-btn:hover {
  background-color: #359e75;
}

.error-message {
  color: #ff4444;
  text-align: center;
  margin-top: 1rem;
  margin-bottom: 0;
}
</style>
