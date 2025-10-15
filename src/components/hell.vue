
<template>
  <div class="card">
    <input type="number" v-model="a">{{ a }}<br>
    <input type="button" @click="adds" value="+100">
    <input type="button" @click="jianfa" value="-50">
    <input type="button" @click="o" value="重置">
  </div>
</template>

<script setup>
import { ref } from 'vue'
const a =ref(5);
const jianfa =()=>{
  a.value-=50;
}
const o =()=>{
    a.value=0;
}
const adds =()=>{ 
  if(a.value==''){
    a.value=0;
  };
  a.value+=100;
};

</script>
<style scoped>
.read-the-docs {
  color: #888;
}
</style>
