<template>
  <div class="image-display">
    <!-- 加载中状态 -->
    <div v-if="isLoading" class="loading">加载中...</div>
    <!-- 图片展示（使用Blob URL） -->
    <img
      v-else
      :src="blobImageUrl" 
      :alt="alt"
      @load="isLoading = false" 
      @error="handleImageError"
      class="image"  
    />
    <!-- 错误兜底 -->
    <div v-if="hasError" class="error">图片加载失败</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

// 接收父组件传递的 props（图片原始地址）
const props = defineProps({
  url: {
    // type: String,
     type: [String, null],
     required: true, // 父组件需传递图片的原始地址（如图片ID或相对路径）
     default: null
  },
  alt: {
    type: String,
    default: '商品', // 图片描述
  },
});

// 状态管理：加载中、加载错误
const isLoading = ref(true); // 初始为加载中
const hasError = ref(false);

// 存储转换后的Blob图片URL（供img标签使用）
const blobImageUrl = ref('');

// 组件挂载后开始获取图片
onMounted(() => {
  fetchImage();
});

// 核心逻辑：通过axios获取Blob图片并转换为可访问的URL
const fetchImage = async () => {
  if(props.url === 'undefined' || props.url === null){
    return ;
  }
  try {
    // 发起请求获取图片Blob数据（注意：url需拼接完整后端接口地址）
    const response = await axios.get(
      `http://localhost/img/${props.url}`, // 后端图片接口地址
      { responseType: 'blob' } // 关键：指定响应类型为Blob（二进制图片数据）
    );

    // 将Blob对象转换为浏览器可直接访问的URL（临时URL，关闭页面后自动失效）
    blobImageUrl.value = URL.createObjectURL(response.data);
    isLoading.value = false; // 关闭加载状态
  } catch (error) {
    // 请求失败（如网络错误、接口异常）
    console.error('图片获取失败：', error);
    isLoading.value = false; // 关闭加载状态
    hasError.value = true; // 显示错误提示
  }
};

// 图片加载失败处理（如Blob URL有效但图片无法显示）
const handleImageError = () => {
  isLoading.value = false;
  hasError.value = true;
};
</script>

<style scoped>
.image-display {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100px; /* 固定宽度 */
  height: 100px; /* 固定高度 */
  object-fit: cover; /*保持比例，裁剪多余部分*/
}

.loading, .error {
  padding: 16px;
  color: #666;
}

.image {
  max-width: 100%;
  height: auto;
  width: 200px;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>