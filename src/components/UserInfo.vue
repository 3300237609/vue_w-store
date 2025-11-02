<template>
  <div class="Info">
      <div class="circle-img-container">
        <img-display :url="url" class="circle-img" />
      </div>
      <div>
        <button v-if="stutas" @click="handleLogout" class="logout-btn">退出登录</button>
        <button v-else @click="handleLogin" class="logout-btn">登录</button>
      </div>
  </div>
</template>

<script setup>
import axios from 'axios';

// 导入路由实例（根据你的项目路由文件路径调整）
import router from '../router';
import { ref, onBeforeMount } from 'vue';
import ImgDisplay from './ImgDisplay.vue';

const stutas =ref(true);
 
const url =ref();
onBeforeMount(()=>{
url.value=getUserInfoFromStorage();
});


const getUserInfoFromStorage =()=>{
 try {
    // 1. 从本地存储获取 userInfo 字符串
    const userInfoStr = localStorage.getItem('userInfo');
    if (!userInfoStr) {
      console.log('本地存储中未找到 userInfo');
      stutas.value=false;
      return "/Head/img_1.png";
    }

    // 2. 解析为 JSON 对象
    const userInfo = JSON.parse(userInfoStr);

    // 3. 提取 img 属性并返回
    if (userInfo && userInfo.img) {
      return userInfo.img;
    } else {
      console.log('userInfo 中不存在 img 属性');
      return null;
    }
  } catch (error) {
    console.error('解析 userInfo 失败：', error);
    return null;
  }

}
const checkLogin = async ()  =>{
     try{ 
        const res = await  axios.get('http://localhost/checkLogin');
        if (res.data.code === 1) {
        // 验证成功
        stutas.value=true;
       url.value=UserDate.img;
      } else {
        // 验证失败：未登录，
        stutas.value=false;
      }
      } 
      catch(error){
         stutas.value=false; 
      }
}
const handleLogout = async () => {
  try {
    // 清除本地存储
    localStorage.removeItem('userInfo');
    // 等待后端 logout 请求完成
    const out = await axios.create({ withCredentials: true }).post('http://localhost/logout');
    // 请求成功后再跳转
    router.push('/login');
  } catch (error) {
    // 捕获并处理错误（如网络异常、后端报错等）
    console.error('退出登录失败：', error);
    alert('退出登录失败，请重试');
  }
};
const handleLogin =  () => {
    router.push('/login');
}
</script>

<style>
.Info{
   display: flex;
  justify-content: space-between; /* 第一个靠左，最后一个靠右，中间元素均匀分布间隙 */
     margin: 20px 0; /* 图片间添加间距 */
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

.demo-type {
  display: flex;
}
.demo-type > div {
  flex: 1;
  text-align: center;
}

.demo-type > div:not(:last-child) {
  border-right: 1px solid var(--el-border-color);
}
/* 圆形图片容器：控制尺寸（缩小）和圆形裁剪 */
    .circle-img-container {
      width: 50px; /* 缩小后的宽度（根据需求调整） */
      height: 50px; /* 高度与宽度一致，确保是正圆 */
      border-radius: 50%; /* 关键：裁剪为圆形 */
      overflow: hidden; /* 隐藏图片超出容器的部分 */
      margin: 10px; /* 多个图片之间的间距 */
      border: 2px solid #e40505; /* 可选：加个边框更明显 */
    }
    

    /* 图片样式：填充容器并保持比例 */
    .circle-img {
      /* 第一步：将原图缩小到比容器稍大的尺寸（确保缩小后内容足够） */
      max-width: 55px; /* 缩小后的最大宽度（比容器宽一点，保证裁剪时有足够内容） */
      max-height: 55px; /* 缩小后的最大高度 */
      /* 第二步：让缩小后的图片在容器中居中（确保裁剪中间区域） */
      display: block;
      margin: 0 auto; /* 水平居中 */
      /* transform: translateY(-10%); 可选：微调垂直位置，避免顶部/底部内容被裁太多 */
    }
</style>