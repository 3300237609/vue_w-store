<template>
  <div class="product-card">
    <!-- 加载状态 -->
    <div v-if="isLoading" class="loading">加载商品中...</div>
    <!-- 错误提示 -->
    <div v-else-if="error" class="error">商品加载失败</div>
    <!-- 商品展示 -->
    <div v-else class="product-content">
      <!-- 商品图片 -->
      <ImgDisplay 
        :url="product.mainImage" 
        :alt="product.name" 
        class="product-image"
      />
      <!-- 商品信息 -->
      <div class="product-info">
        <p class="product-name">{{ product.name }}</p>
        <p class="product-price" >
            <a id="price"> ¥{{ product.price.toFixed(2) /100}}</a>
            <b id="sales">已售{{ product.sales }}</b>
           </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import ImgDisplay from '../components/ImgDisplay.vue'; // 请根据实际路径调整

// 接收商品ID（Long类型）
const props = defineProps({
  id: {
    type: Number,
    required: true,
    description: '商品ID（Long类型，用于请求接口）'
  }
});

// 响应式变量
const product = ref(null);
const isLoading = ref(true);
const error = ref('');

// 组件挂载后请求商品数据
onMounted(() => {
  fetchProduct();
});

// 请求商品详情接口
const fetchProduct = async () => {
  try {
    const response = await axios.get(`http://localhost/product/${props.id}`);
    const result = response.data;
    if (result.code === 1 && result.data) {
      product.value = result.data;
    } else {
      error.value = result.msg || '商品数据异常';
    }
  } catch (err) {
    error.value = '网络错误，无法加载商品';
    console.error('商品接口请求失败：', err);
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
/* 正常状态下的边框（默认样式） */
.product-card {
  width: 240px;
  border: 1px solid #eee; /* 默认边框（浅灰色） */
  border-radius: 8px;
  padding: 8px;
  transition: border-color 0.3s; /* 可选：添加过渡动画，边框颜色变化更平滑 */
}

/* 鼠标悬停（hover）时的边框（橙色） */
.product-card:hover {
  border-color: #ff4f42; /* 橙色边框（可根据需求调整色值） */
  border-width: 2px; /* 可选：悬停时边框稍粗，更明显 */
}

.loading, .error {
  padding: 16px;
  text-align: center;
  color: #666;
}

.error {
  color: #f56c6c;
}

.product-content {
  display: flex;
  flex-direction: column;
}

.product-image {
  width: 100%;
  height: auto;
  display: block;
}

#price{
   padding-right: 20px;
}
#sales{
  color: #666;
  
}
.product-price {
  display: flex;          /* 开启Flex布局，子元素横向排列 */
  align-items: center;    /* 子元素垂直居中 */
  justify-content: space-between; /* 两个元素分别靠两端（可根据需求调整，如用space-around） */
}
.product-info {
  padding: 8px;
}


.product-name {
  font-size: 14px;
  color: #333;
  margin: 0 0 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* 悬停时，名称同步变色（与边框颜色呼应） */
.product-card:hover .product-name {
  color: #ff4f42; /* 名称变橙色（可自定义其他颜色） */
}

.product-price {
  font-size: 16px;
  color: #ff4f42;
  font-weight: bold;
  margin: 0;
}
</style>