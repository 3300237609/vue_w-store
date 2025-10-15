import { createApp } from 'vue'
import App from './App.vue'
import router from'./router'//导入路由的配置文件
import axios from 'axios';


const app = createApp(App);
// 全局配置axios
app.config.globalProperties.$axios = axios;
app.use(router)//注册路由插件
app.mount('#app')

