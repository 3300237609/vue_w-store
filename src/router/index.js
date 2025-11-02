import { createRouter, createWebHistory } from 'vue-router';
import Login from '../views/Login.vue';
import Home from '../views/Home.vue';
import axios from 'axios';

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/home',
    name: 'Home',
    component: Home,
    meta: { requiresAuth: true } // 标记需要登录的页面
  },
  {
    path: '/',
    redirect: '/home' // 默认重定向到首页
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});


// 路由守卫（异步逻辑，需用 async/await）
router.beforeEach(async (to, from, next) => {
  // 1. 如果访问登录页：直接放行（后续会判断是否已登录）
  if (to.name === 'Login') {
    next();
    return;
  }

  // 2. 需要登录权限的页面：调用验证接口
  if (to.meta.requiresAuth) {
    try {
      // 调用后端验证接口（浏览器会自动携带 HttpOnly Cookie）
      const res = await axios.get('http://localhost/checkLogin');
      
      if (res.data.code === 1) {
        // 验证成功：已登录，放行
        next();
      } else {
        // 验证失败：未登录，跳转到登录页
        next({ name: 'Login' });
        
      }
    } catch (error) {
      // 接口请求失败（如网络错误）：默认视为未登录
      console.error('验证登录状态失败：', error);
      // 清除本地存储
      localStorage.removeItem('userInfo');

      // next({ name: 'Login' });
       next();
    }
  } else {
    // 不需要登录的页面：直接放行
    next();
  }
});

export default router;
