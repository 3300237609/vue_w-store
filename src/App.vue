<!-- 展示模板 -->
<template>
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

