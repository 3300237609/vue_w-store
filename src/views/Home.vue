
<template>
  <div class="common-layout" >
    <el-container class="home-container">
      <el-header class="head"><user-info id ="userInfo"/>             
          <h1 >欢迎来到W-STORE首页 </h1>
      </el-header>
      <product-info ref="info"/>


      <el-main class="main"><product-list  :callProductInfoMethods="getInfo"  @product-click="handleProductId" /></el-main>
      <el-footer><cart/></el-footer>
    </el-container>
  </div>
</template>



<script setup>
import { useRouter } from 'vue-router';
import ProductInfo from '../components/ProductInfo.vue';

import Tabs from './Tabs.vue';
import ProductList from '../components/ProductList.vue'
import UserInfo from '../components/UserInfo.vue';
import Cart from '../components/Cart.vue';
import { ref, onMounted, reactive} from 'vue';

const router = useRouter();
const info =ref(null)
const productInfoMethods = reactive({
  openModal : null
});
const getInfo =()=>{
  return productInfoMethods
}
onMounted(() => {
  if (info.value) {
    productInfoMethods.openModal  = info.value.openModal ;
  }})

  // 接收ProductList传递的商品ID，调用ProductInfo的openModal
const handleProductId = (productId) => {
  // 确保ProductInfo已挂载，调用其openModal并传递ID
  if (info.value) {

    info.value.openModal(productId);
  }
};
</script>

<style scoped>
.home-container {
  padding: 2rem;
  text-align: center;
}
#userInfo{
  float: right;
}

.head {
   position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  /* 核心修改：设置高度 */
  height: 80px;       /* 固定高度（如80像素） */
  /* 或使用视口单位 */
  height: 10vh;       /* 视口高度的15% */
  z-index: 9999;
 background-color: rgb(113, 207, 118);
}
.main {
  padding-top: 80px; /* 与组件高度一致 */
}
</style>
