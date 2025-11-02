<template>
  <div class="product-card" @click="openModal">
    <!-- 直接渲染父组件传递的商品对象（无需加载/错误状态） -->
    <div class="product-content">
      <!-- 商品图片 -->
      <ImgDisplay 
        :url="product.mainImage" 
        :alt="product.name" 
        class="product-image"
      />
      <!-- 商品信息 -->
      <div class="product-info">
        <p class="product-name">{{ product.name }}</p>
        <p class="product-price">
          <a id="price"> ¥{{ (product.price / 100).toFixed(2) }}</a> <!-- 修正价格计算顺序 -->
          <b id="sales">已售{{ product.sales }}</b>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import ImgDisplay from '../components/ImgDisplay.vue'; 

// 接收父组件传递的商品对象（props）
const props = defineProps({
  product: {
    type: Object,
    required: true, // 强制父组件必须传递该对象
    description: '父组件传递的商品对象，包含mainImage、name、price、sales等属性'
  }
});

// 点击商品卡片时，触发自定义事件并传递商品数据
const handleProductClick = () => {
  emit('product-click', props.product);
};
</script>

<style scoped>
.product-card {
  width: 240px;
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 8px;
  transition: border-color 0.3s;
  background-color: #eee;
}

.product-card:hover {
  border-color: #ff4f42;
  border-width: 2px;
}

.product-content {
  display: flex;
   flex-direction: column; /* 子元素垂直排列 */
  height: 280px; /* 父容器需有明确高度 */
  flex-direction: column;
}

.product-image {
  width: 100%;
  height: auto;
  display: block;
}

#price {
  padding-right: 20px;
}

#sales {
  color: #666;
}

.product-price {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 16px;
  color: #ff4f42;
  font-weight: bold;
  margin: 0;
}

.product-info {
  padding: 8px;
  margin-top: auto
}

.product-name {
  font-size: 14px;
  color: #333;
  margin: 0 0 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.product-card:hover .product-name {
  color: #ff4f42;
}
</style>