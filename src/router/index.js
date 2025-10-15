import { createRouter, createWebHistory } from 'vue-router';
import Login from '../views/Login.vue';
import Home from '../views/Home.vue';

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

// 路由守卫：控制访问权限
router.beforeEach((to, from, next) => {
  // 检查当前路由是否需要登录权限
  if (to.meta.requiresAuth) {
    // 检查本地存储中是否有JWT
    const jwt = localStorage.getItem('jwt');
    
    if (jwt) {
      // 有JWT，允许访问
      next();
    } else {
      // 没有JWT，重定向到登录页
      next({ name: 'Login' });
    }
  } else {
    // 不需要登录权限的页面直接放行
    next();
  }
  
  // 如果已登录用户访问登录页，重定向到首页
  if (to.name === 'Login' && localStorage.getItem('jwt')) {
    next({ name: 'Home' });
  }
});

export default router;
