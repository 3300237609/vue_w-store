import { createApp } from 'vue'
import App from './App.vue'
import router from'./router'//导入路由的配置文件
import axios from 'axios';
import ImgDisplay from './components/ImgDisplay.vue';

// 引入全局样式（关键步骤）
import './assets/css/global.css';


const app = createApp(App);
// 全局配置axios
app.component("ImgDisplay",ImgDisplay);
app.config.globalProperties.$axios = axios;
app.use(router); //注册路由插件
app.mount('#app');



