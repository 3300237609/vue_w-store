<template>
  <div class="product-list-container">
    <!-- 加载状态 -->
    <div v-if="isLoading" class="loading">加载商品列表中...</div>

    <!-- 错误提示 -->
    <div v-else-if="errorMsg" class="error">{{ errorMsg }}</div>

    <!-- 商品列表 -->
    <div v-else-if="products.length > 0" class="product-grid">
      <ProductDisplay 
        v-for="product in products" 
        :key="product.id"  
        :product="product" 
        @click="handleProductClick(product.id)" 
      />
    </div>

    <!-- 空数据提示 -->
    <div v-else class="empty">暂无商品数据</div>
  </div>
</template>

<script setup>
// 关键：导入 emit（之前缺失）
import { ref, onMounted, defineProps} from 'vue';
import axios from 'axios';
import ProductDisplay from '../components/ProductDisplay.vue';

// 响应式变量
const products = ref([]);
const isLoading = ref(true);
const errorMsg = ref('');
const emit = defineEmits(['product-click']);

// 接收父组件传递的方法（通过 props）
const props = defineProps({
  callProductInfoMethods: {
    type: Function,
    required: true
  }
});

// 打开弹窗：调用父组件传递的方法（修正 props 访问方式）
const openModal = () => {
  // 正确获取父组件传递的子组件方法集合（去掉多余的 .callChildAMethods()）
  const childMethods = props.callProductInfoMethods();
  // 检查方法是否存在，避免报错
  if (childMethods && childMethods.openModal) {
    childMethods.openModal(); 
  }
};

// 组件挂载后请求商品列表
onMounted(() => {
  fetchProductList();
});

// 请求商品列表接口
const fetchProductList = async () => {
  try {
    isLoading.value = true;
    errorMsg.value = '';

    const response = await axios.get('http://localhost/product');
    const result = response.data;

    if (result.code === 1) {
      products.value = result.data || [];
    } else {
      errorMsg.value = '商品列表获取失败：' + (result.msg || '未知错误');
    }
  } catch (error) {
    console.error('商品列表接口请求失败：', error);
    errorMsg.value = '网络错误，无法加载商品列表';
  } finally {
    isLoading.value = false;
  }
};

// 点击商品时，将id转发给父组件Home
const handleProductClick = (productId) => {
  // 通过emit触发事件，将id传给Home
  emit('product-click', productId);
};
</script>

<style scoped>
/* 样式保持不变 */
.product-list-container {
  max-width: 1200px;
  margin: 20px auto;
  padding: 0 16px;
}

.loading, .error, .empty {
  text-align: center;
  padding: 40px 0;
  color: #666;
  font-size: 16px;
}

.error {
  color: #f56c6c;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
}

@media (max-width: 1024px) {
  .product-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (max-width: 768px) {
  .product-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .product-grid {
    grid-template-columns: 1fr;
  }
}
</style>