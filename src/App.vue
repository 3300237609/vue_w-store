<!-- 展示模板 -->
<template>
  <!-- <img alt="Vue logo" src="/dc3b4c7aaee9ebb4e7ee129def18e7e1.jpg" /> -->
  <HelloWorld msg="6666-演都不演了" />
  <!-- <jiafa></jiafa> -->
   <div>
       <RouterView></RouterView>
   </div>
</template>
<!-- Vue 代码 -->
<script>
/* 从 src/components/HelloWorld.vue 中引入 HelloWorld 组件 */
import { RouterView } from 'vue-router';
export default {
  name: 'App',
  components: {
   RouterView
  }
}
</script>

