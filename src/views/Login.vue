<template>
  <div class="login-container">
    <div class="login-card">
      <!-- 新增：登录/注册切换按钮 -->
      <div class="form-toggle">
        <button @click="isLogin = true" :class="{ active: isLogin }">登录</button>
        <button @click="isLogin = false" :class="{ active: !isLogin }">注册</button>
      </div>
      
      <h2 class="login-title">{{ isLogin ? 'W-STORE登录' : 'W-STORE注册' }}</h2>
      
      <!-- 登录表单 -->
      <form v-if="isLogin" @submit.prevent="handleLogin" class="login-form">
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
      
      <!-- 注册表单 -->
      <form v-else @submit.prevent="handleRegister" class="login-form">
        <div class="form-group">
          <label for="registerName">昵称</label>
          <input 
            type="text" 
            id="registerName" 
            v-model="registerName" 
            required
            placeholder="请输入昵称"
          >
        </div>
        <div class="form-group">
          <label for="registerEmail">邮箱</label>
          <input 
            type="email" 
            id="registerEmail" 
            v-model="registerEmail" 
            required
            placeholder="请输入邮箱"
          >
        </div>
        <div class="form-group">
          <label for="registerPassword">密码</label>
          <input 
            type="password" 
            id="registerPassword" 
            v-model="registerPassword" 
            required
            placeholder="请输入密码"
          >
        </div>
        <div class="form-group">
          <label for="registerConfirmPassword">确认密码</label>
          <input 
            type="password" 
            id="registerConfirmPassword" 
            v-model="registerConfirmPassword" 
            required
            placeholder="请确认密码"
          >
        </div>
        <button type="submit" class="login-btn">注册</button>
        <p v-if="registerErrorMsg" class="error-message">{{ registerErrorMsg }}</p>
      </form>
    </div>
  </div>
</template>
<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

// 登录相关变量
const name = ref('');
const password = ref('');
const errorMsg = ref('');

// 注册相关变量
const isLogin = ref(true); // 控制表单显示（true=登录，false=注册）
const registerName = ref('');
const registerPassword = ref('');
const registerConfirmPassword = ref('');
const registerEmail = ref('');
const registerErrorMsg = ref('');

const router = useRouter();

// 登录逻辑（保持原有）
const handleLogin = async () => {
  try {
    errorMsg.value = '';
    const response = await axios.create({ withCredentials: true })
      .post('http://localhost/login', {
        name: name.value,
        password: password.value
      });
    if (response.data.code === 1) {
      localStorage.setItem('userInfo', JSON.stringify(response.data.data));
      router.push({ name: 'Home' });
    } else {
      errorMsg.value = '登录失败，请检查用户名和密码';
    }
  } catch (error) {
    console.error('登录请求失败:', error);
    errorMsg.value = '网络错误，请稍后重试';
  }
};

// 新增：注册逻辑
const handleRegister = async () => {
  try {
    registerErrorMsg.value = '';
    // 表单验证：密码一致性
    if (registerPassword.value !== registerConfirmPassword.value) {
      registerErrorMsg.value = '两次输入的密码不一致';
      return;
    }
    // 发送注册请求（需后端配合提供注册接口）
    const response = await axios.create({ withCredentials: true })
      .post('http://localhost/register', {
        name: registerName.value,
        email: registerEmail.value,
        password: registerPassword.value
      });
    if (response.data.code === 1) {
      isLogin.value = true; // 注册成功后切换回登录表单
      errorMsg.value = '注册成功，请登录';
    } else {
      registerErrorMsg.value = response.data.msg || '注册失败，请稍后重试';
    }
  } catch (error) {
    console.error('注册请求失败:', error);
    registerErrorMsg.value = '网络错误，请稍后重试';
  }
};
</script>
<style scoped>
/* 新增：切换按钮样式 */
.form-toggle {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 1rem;
}

.form-toggle button {
  background: none;
  border: none;
  padding: 0.5rem;
  cursor: pointer;
  color: #666;
  font-size: 0.9rem;
}

.form-toggle button.active {
  color: #42b983;
  font-weight: bold;
}

/* 原有样式保持不变 */
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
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