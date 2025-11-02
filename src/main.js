import { createApp } from 'vue'
import App from './App.vue'
import router from'./router'//导入路由的配置文件
import axios from 'axios';
import ImgDisplay from './components/ImgDisplay.vue';

import ElementPlus from 'element-plus' // 导入 Element Plus 核心
import 'element-plus/dist/index.css' // 导入 Element Plus 样式（必须）
import { ElTabs, ElTabPane } from 'element-plus' // 导入需要的组件

// 引入全局样式（关键步骤）
import './assets/css/global.css';

axios.defaults.withCredentials = true;
const app = createApp(App);
// 全局配置axios
app.use(ElementPlus);
// app.use(ElTabs,ElTabPane);
app.component("ImgDisplay",ImgDisplay);
app.config.globalProperties.$axios = axios;
app.use(router); //注册路由插件
app.mount('#app');



