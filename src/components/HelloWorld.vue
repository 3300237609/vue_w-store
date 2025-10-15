
<template>
  <h1>{{ msg }}</h1>

  <div class="card">
    <!-- <button type="button" @click="count++">count is {{ count }}</button> -->
    
  <nav>
    <a @click="goHome">首页</a>
    <a @click="goLogin">登录</a>
  </nav>
 
  </div>
 

 
</template>

<script setup>


import { useRouter } from 'vue-router'; 
import { ref } from 'vue'



 const router = useRouter();
    const goHome = () => router.push('/home');
    const goLogin = () => router.push('/login');




import { ref } from 'vue'
defineProps({
  msg: String,
})
const count = ref(0)
</script>



<style scoped>
.read-the-docs {
  color: #888;
}
</style>
