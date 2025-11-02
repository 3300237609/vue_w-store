<template>
  <div class="product-modal">
    <!-- 弹窗容器 -->
    <div v-if="isShow" class="modal-overlay">
      <div class="modal-content">
        <!-- 关闭按钮 -->
        <button @click="isShow = false" class="close-btn">×</button>

        <!-- 加载状态 -->
        <div v-if="loading" class="loading">加载中...</div>

        <!-- 错误提示 -->
        <div v-if="error" class="error">{{ error }}</div>

        <!-- 产品数据展示 -->
        <div v-else class="product-info">
          <ImgDisplay :url="url" v-if="url" />
          <h3 class="product-name">{{ productData.name }}</h3>
          <p class="product-sku">描述：{{ productData.description }}</p>
          <p class="product-price">价格: ¥{{ productData.price / 100 }}</p>
          <p class="product-sales">销量: {{ productData.sales }}</p>
          <p class="product-category">分类: {{ productData.categoryName }}</p>

          <!-- 购物车操作区域：根据是否在购物车显示对应控件 -->
          <div class="cart-actions" v-if="!isInCart">
            <button 
              class="add-cart-btn" 
              @click.stop="addToCart"
              :disabled="isSubmitting"
            >
              加入购物车
            </button>
          </div>
          <div class="cart-quantity" v-else>
            <button 
              @click.stop="decreaseQuantity" 
              :disabled="isSubmitting"
            >
              -
            </button>
            <span>{{ quantity }}</span>
            <button 
              @click.stop="increaseQuantity" 
              :disabled="isSubmitting"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';
import ImgDisplay from './ImgDisplay.vue';

// 控制弹窗显示
const isShow = ref(false);
// 加载状态（产品详情+购物车状态检查）
const loading = ref(false);
// 错误信息
const error = ref('');
// 产品数据
const productData = ref({});
const url = ref("");

// 购物车相关状态（确保quantity始终为数值类型）
const isInCart = ref(false); // 是否在购物车中
const quantity = ref(1); // 购物车中的数量（初始化为数值1）
const isSubmitting = ref(false); // 防止重复提交

// 接收商品ID，打开弹窗并请求数据（含购物车状态检查）
const openModal = async (productId) => {
  // 重置状态（确保quantity为数值）
  productData.value = {};
  url.value = "";
  isInCart.value = false;
  quantity.value = 1; // 显式设置为数值1
  isShow.value = true;
  loading.value = true;
  error.value = '';

  try {
    // 1. 请求产品详情
    const productResponse = await axios.get(`http://localhost/product/${productId}`);
    if (productResponse.data.code !== 1) {
      error.value = '数据获取失败';
      loading.value = false;
      return;
    }
    productData.value = productResponse.data.data;
    url.value = productData.value.mainImage;
    const sku = productData.value.sku;

    // 2. 若有sku，请求检查该商品是否在购物车中
    if (sku) {
      const cartCheckResponse = await axios.get(`http://localhost/cart/${sku}`, {
        withCredentials: true // 携带Cookie
      });

      // 根据返回code处理状态，强制转换数量为数值
      if (cartCheckResponse.data.code === 1) {
        isInCart.value = true;
        // 核心修复：将接口返回的可能为字符串的数量转为数值
        quantity.value = Number(cartCheckResponse.data.data) || 1; 
      } else if (cartCheckResponse.data.code === 0) {
        isInCart.value = false;
      } else {
        error.value = cartCheckResponse.data.msg || '购物车状态检查失败';
      }
    } else {
      error.value = '商品信息异常，无法检查购物车状态';
    }
  } catch (err) {
    console.error('加载失败:', err);
    error.value = err.response?.status === 401 
      ? '未登录，请先登录' 
      : '网络或服务器异常，加载失败';
  } finally {
    loading.value = false;
  }
};

// 加入购物车：PUT请求，接口为 /cart，参数为sku
const addToCart = async () => {
  const sku = productData.value.sku;
  if (!sku) {
    error.value = '商品信息异常，无法加入购物车';
    return;
  }

  isSubmitting.value = true;
  error.value = '';
  try {
    const response = await axios.put(
      'http://localhost/cart',
      { sku: sku },
      {
        withCredentials: true,
        headers: { 'Content-Type': 'application/json' }
      }
    );

    if (response.data.code === 1) {
      isInCart.value = true;
      quantity.value = 1; // 显式设置为数值1
    } else {
      error.value = response.data.msg || '加入购物车失败';
    }
  } catch (err) {
    console.error('加入购物车失败:', err);
    error.value = err.response?.status === 401 ? '未登录，请先登录' : '服务器或网络异常';
  } finally {
    isSubmitting.value = false;
  }
};

// 数量变更：POST请求，接口为 /cart，携带 sku + operation 参数
const updateQuantity = async (operation) => {
  const sku = productData.value.sku;
  if (!sku) {
    error.value = '商品信息异常，无法更新数量';
    return;
  }

  isSubmitting.value = true;
  error.value = '';
  try {
    const response = await axios.post(
      'http://localhost/cart',
      { sku: sku, operation: operation },
      {
        withCredentials: true,
        headers: { 'Content-Type': 'application/json' }
      }
    );

    if (response.data.code === 1) {
      // 核心修复：强制转换当前数量为数值后再运算
      const currentQuantity = Number(quantity.value);
      const newQuantity = currentQuantity + operation;
      
      if (newQuantity <= 0) {
        isInCart.value = false;
        quantity.value = 1; // 重置为数值1
      } else {
        quantity.value = newQuantity; // 确保结果为数值
      }
    } else {
      error.value = response.data.msg || '数量更新失败';
    }
  } catch (err) {
    console.error('数量更新失败:', err);
    error.value = err.response?.status === 401 ? '未登录，请先登录' : '服务器或网络异常';
  } finally {
    isSubmitting.value = false;
  }
};

// 增加/减少数量（调用时已确保operation为数值）
const increaseQuantity = () => updateQuantity(1);
const decreaseQuantity = () => updateQuantity(-1);

// 暴露openModal方法供父组件调用
defineExpose({ openModal });
</script>

<style scoped>
.product-modal {
  text-align: center;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

.modal-content {
  background-color: white;
  padding: 2rem;
  border-radius: 8px;
  width: 90%;
  max-width: 500px;
  position: relative;
}

.close-btn {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
}

.loading, .error {
  padding: 1rem;
  text-align: center;
}

.error {
  color: #ff4444;
}

.product-info {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.product-name {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
}

.product-sku, .product-price, .product-sales, .product-category {
  margin-bottom: 0.5rem;
  color: #555;
}

.product-price {
  color: #ff4444;
  font-weight: bold;
  font-size: 1.2rem;
}

/* 购物车操作样式 */
.cart-actions {
  margin-top: 1rem;
  width: 100%;
}

.add-cart-btn {
  width: 100%;
  padding: 0.5rem;
  background-color: #ff4444;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.add-cart-btn:disabled,
.cart-quantity button:disabled {
  cursor: not-allowed;
  background-color: #f5f5f5;
  color: #999;
  border-color: #ddd;
}

.add-cart-btn:hover:not(:disabled) {
  background-color: #e03e32;
}

.cart-quantity {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 1rem;
  width: 100%;
}

.cart-quantity button {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #ddd;
  background-color: white;
  cursor: pointer;
}

.cart-quantity span {
  width: 30px;
  text-align: center;
}
</style>