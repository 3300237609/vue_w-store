<template>
  <div class="cart-container">
    <!-- 购物车头部 -->
    <div class="cart-header" @click="toggleCart">
      <i class="cart-icon">🛒</i>
      <span class="cart-title">购物车</span>
      <span class="cart-count" v-if="cartList.length > 0">({{ cartList.length }})</span>
    </div>

    <!-- 购物车内容 -->
    <div class="cart-content" v-show="isExpanded">
      <!-- 加载状态 -->
      <div class="loading" v-if="isLoading">加载中...</div>

      <!-- 空购物车提示（数据为空且无错误时） -->
      <div class="empty-tip" v-else-if="cartList.length === 0 && !errorMsg">
        购物车为空，快去选购商品吧～
      </div>

      <!-- 加载失败提示（有错误时） -->
      <div class="error-tip" v-else-if="errorMsg">
        {{ errorMsg }}
      </div>

      <!-- 购物车商品列表（数据不为空且无错误时） -->
      <div class="cart-list" v-else>
        <div 
          class="cart-item" 
          v-for="item in cartList" 
          :key="item.productSku"
        >
          <!-- 商品选中状态 -->
          <input 
            type="checkbox" 
            v-model="item.selected" 
            class="item-checkbox"
            @change="updateSelectStatus"
            :disabled="isSubmitting"
          >
          
          <!-- 商品图片 -->
          <ImgDisplay 
            :url="item.productImage" 
            :alt="item.productName" 
            class="item-image"
            v-if="item.productImage"
          />

          <!-- 商品信息 -->
          <div class="item-info">
            <p class="item-name">{{ item.productName }}</p>
            <p class="item-sku">SKU: {{ item.productSku }}</p>
            <p class="item-price">¥{{ (Number(item.productPrice) / 100).toFixed(2) }}</p>
          </div>

          <!-- 商品数量（支持数量1时点击减号） -->
          <div class="item-quantity">
            <button 
              @click="decreaseQuantity(item)" 
              :disabled="isSubmitting"  
              :class="{ disabled: isSubmitting }"
            >
              -
            </button>
            <span>{{ item.quantity }}</span>
            <button 
              @click="increaseQuantity(item)" 
              :disabled="isSubmitting"
              :class="{ disabled: isSubmitting }"
            >
              +
            </button>
          </div>
        </div>
      </div>

      <!-- 底部结算栏 -->
      <div class="cart-footer" v-if="!isLoading && cartList.length > 0 && !errorMsg">
        <div class="select-all">
          <input 
            type="checkbox" 
            v-model="isAllSelected" 
            @change="handleAllSelect"
            :disabled="isSubmitting"
          >
          全选
        </div>
        <div class="total-price">
          合计: <span class="price">¥{{ totalPrice.toFixed(2) }}</span>
        </div>
        <button 
          class="checkout-btn" 
          :disabled="isSubmitting"
        >
          结算
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import axios from 'axios';
import ImgDisplay from './ImgDisplay.vue';

// 响应式变量
const cartList = ref([]);          // 购物车商品列表
const isExpanded = ref(false);     // 购物车是否展开
const isLoading = ref(false);      // 整体加载状态
const isSubmitting = ref(false);   // 数量变更请求状态
const errorMsg = ref('');          // 错误提示信息

// 全选状态（计算属性）
const isAllSelected = computed(() => {
  if (cartList.value.length === 0) return false;
  return cartList.value.every(item => item.selected);
});

// 计算总价（确保价格为有效数字，避免NaN）
const totalPrice = computed(() => {
  return cartList.value.reduce((sum, item) => {
    if (item.selected && typeof item.productPrice === 'number' && typeof item.quantity === 'number') {
      return sum + (item.productPrice * item.quantity);
    }
    return sum;
  }, 0) / 100; // 分转元
});

// 切换购物车展开/折叠
const toggleCart = () => {
  isExpanded.value = !isExpanded.value;
};

// 单个商品选中状态变化时更新全选
const updateSelectStatus = () => {
  isAllSelected.value; // 触发计算属性更新
};

// 全选/取消全选
const handleAllSelect = (e) => {
  const isChecked = e.target.checked;
  cartList.value.forEach(item => {
    item.selected = isChecked;
  });
};

// 请求购物车数据（数据校验+错误处理）
const fetchCartData = async () => {
  isLoading.value = true;
  errorMsg.value = '';
  try {
    const response = await axios.get('http://localhost/cart', {
      withCredentials: true, // 携带Cookie
    });
    if (response.data.code === 1) {
      // 数据校验：确保quantity和productPrice为有效数字
      cartList.value = response.data.data.map(item => ({
        ...item,
        selected: item.selected !== undefined ? item.selected : true,
        quantity: Number(item.quantity) || 1, // 数量默认为1
        productPrice: Number(item.productPrice) || 0 // 价格默认为0
      }));
    } else {
      errorMsg.value = response.data.msg || '购物车数据加载失败';
    }
  } catch (error) {
    if(error.response.status === 401){
     errorMsg.value = '没有登录！无法加载购物车';
    }else{
      console.error('购物车请求失败:', error);
    errorMsg.value = '网络错误，无法加载购物车';
    }
  } finally {
    isLoading.value = false;
  }
};

// 数量变更请求（请求成功后重新加载购物车数据）
const updateQuantity = async (item, operation) => {
  isSubmitting.value = true;
  errorMsg.value = '';
  try {
    const response = await axios.post(
      'http://localhost/cart',
      {
        sku: item.productSku,
        operation: operation // 1: 增加，-1: 减少
      },
      {
        withCredentials: true,
        headers: { 'Content-Type': 'application/json' }
      }
    );

    if (response.data.code === 1) {
      // 后端返回成功后，重新请求购物车数据以确保同步
      await fetchCartData();
    } else {
      errorMsg.value = response.data.msg || '数量更新失败';
    }
  } catch (error) {
    console.error('数量更新请求失败:', error);
    errorMsg.value = '服务器异常，无法更新数量';
  } finally {
    isSubmitting.value = false;
  }
};

// 增加数量
const increaseQuantity = (item) => {
  updateQuantity(item, 1);
};

// 减少数量（支持数量1时点击）
const decreaseQuantity = (item) => {
  updateQuantity(item, -1);
};

// 初始化加载购物车
onMounted(() => {
  fetchCartData();
});
</script>

<style scoped>
/* 样式保持不变 */
.cart-container {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  background-color: white;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
  z-index: 999;
}

.cart-header {
  display: flex;
  align-items: center;
  padding: 12px 20px;
  cursor: pointer;
  border-bottom: 1px solid #eee;
  background-color: #f9f9f9;
}

.cart-icon {
  font-size: 20px;
  margin-right: 8px;
}

.cart-title {
  font-size: 16px;
  font-weight: bold;
}

.cart-count {
  margin-left: 4px;
  padding: 2px 6px;
  background-color: #ff4444;
  color: white;
  border-radius: 50%;
  font-size: 12px;
}

.cart-content {
  max-height: 400px;
  overflow-y: auto;
  padding: 10px 20px;
  background-color: white;
}

.loading, .empty-tip, .error-tip {
  text-align: center;
  padding: 20px 0;
  font-size: 14px;
}

.loading {
  color: #666;
}

.empty-tip {
  color: #999;
}

.error-tip {
  color: #ff4444;
}

.cart-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.cart-item {
  display: flex;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #eee;
}

.item-checkbox {
  margin-right: 10px;
  width: 16px;
  height: 16px;
}

.item-image {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 4px;
  margin-right: 10px;
}

.item-info {
  flex: 1;
  margin-right: 10px;
  overflow: hidden;
}

.item-name {
  font-size: 14px;
  margin-bottom: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item-sku {
  font-size: 12px;
  color: #999;
  margin-bottom: 4px;
}

.item-price {
  font-size: 14px;
  color: #ff4444;
  font-weight: 500;
}

.item-quantity {
  display: flex;
  align-items: center;
}

.item-quantity button {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #ddd;
  background-color: white;
  cursor: pointer;
  border-radius: 4px;
}

.item-quantity button.disabled {
  cursor: not-allowed;
  color: #ccc;
  border-color: #eee;
  background-color: #f9f9f9;
}

.item-quantity span {
  width: 30px;
  text-align: center;
  font-size: 14px;
}

.cart-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  margin-top: 10px;
  border-top: 1px solid #eee;
}

.select-all {
  display: flex;
  align-items: center;
  font-size: 14px;
}

.select-all input {
  margin-right: 4px;
  width: 16px;
  height: 16px;
}

.total-price {
  font-size: 14px;
}

.price {
  color: #ff4444;
  font-weight: bold;
  font-size: 16px;
}

.checkout-btn {
  padding: 8px 20px;
  background-color: #ff4444;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.checkout-btn:disabled {
  background-color: #ff9999;
  cursor: not-allowed;
}

.cart-content::-webkit-scrollbar {
  width: 6px;
}

.cart-content::-webkit-scrollbar-thumb {
  background-color: #ddd;
  border-radius: 3px;
}
</style>