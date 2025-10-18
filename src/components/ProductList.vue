<template>
  <div class="product-list-container">
    <!-- 加载状态 -->
    <div v-if="isLoading" class="loading">加载商品列表中...</div>

    <!-- 错误提示 -->
    <div v-else-if="errorMsg" class="error">{{ errorMsg }}</div>

    <!-- 商品列表（接口成功返回后） -->
    <div v-else-if="products.length > 0" class="product-grid">
      <!-- 遍历商品集合，每个商品传给ProductDisplay组件 -->
      <ProductDisplay 
        v-for="product in products" 
        :key="product.id"  
        :product="product" 
      />
    </div>

    <!-- 空数据提示 -->
    <div v-else class="empty">暂无商品数据</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import ProductDisplay from '../components/ProductDisplay.vue'; // 导入单个商品组件（路径根据实际调整）

// 响应式变量
const products = ref([]); // 存储商品集合
const isLoading = ref(true); // 加载状态
const errorMsg = ref(''); // 错误信息

// 组件挂载后请求商品列表接口
onMounted(() => {
  fetchProductList();
});

// 请求商品列表接口（GET /product）
const fetchProductList = async () => {
  try {
    isLoading.value = true;
    errorMsg.value = '';

    const response = await axios.get('http://localhost/product'); // 调用接口
    const result = response.data;

    // 校验接口返回状态（code=1表示成功）
    if (result.code === 1) {
      products.value = result.data || []; // 赋值商品集合（默认空数组）
    } else {
      errorMsg.value = '商品列表获取失败：' + (result.msg || '未知错误');
    }
  } catch (error) {
    console.error('商品列表接口请求失败：', error);
    errorMsg.value = '网络错误，无法加载商品列表';
  } finally {
    isLoading.value = false; // 结束加载状态
  }
};
</script>

<style scoped>
.product-list-container {
  max-width: 1200px; /* 限制最大宽度，避免过宽 */
  margin: 20px auto; /* 居中显示 */
  padding: 0 16px; /* 左右内边距，避免贴边 */
}

/* 加载/错误/空数据状态样式 */
.loading, .error, .empty {
  text-align: center;
  padding: 40px 0;
  color: #666;
  font-size: 16px;
}

.error {
  color: #f56c6c; /* 错误信息红色 */
}

/* 商品网格布局：每行5个 */
.product-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr); /* 5列，每列宽度平均分配 */
  gap: 20px; /* 商品之间的间距（水平和垂直） */
}

/* 响应式调整：小屏幕自动减少列数 */
@media (max-width: 1024px) {
  .product-grid {
    grid-template-columns: repeat(4, 1fr); /* 平板：每行4个 */
  }
}

@media (max-width: 768px) {
  .product-grid {
    grid-template-columns: repeat(2, 1fr); /* 手机横屏：每行2个 */
  }
}

@media (max-width: 480px) {
  .product-grid {
    grid-template-columns: 1fr; /* 手机竖屏：每行1个 */
  }
}
</style>