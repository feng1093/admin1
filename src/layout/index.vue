<script setup lang="ts" name="Layout">
import { Key } from '@/stores/auth';
import { Session } from '@/utils/storage';
import request from "@/utils/request";
import {GetUsersToken} from '@/api/auth'
   import { defineAsyncComponent,provide,reactive, toRefs,onMounted ,nextTick } from 'vue';
   const LayoutAside=defineAsyncComponent(()=>import('./layoutAside/index.vue'));
   const LayoutHeader=defineAsyncComponent(()=>import('./layoutHeader/index.vue'));
   const LayoutMain=defineAsyncComponent(()=>import('./layoutMain/index.vue'));
   const state=reactive({
      users:{
        type:0,
        img:'',
        uname:'',
        id:0
      }
   })

   const {users} ={...toRefs(state)};


   onMounted(()=>{
   })


const tableName = Session.get("tableName");
const response = request({
    url: `${tableName}/session`,
    method: 'POST'
}).then(resp => {
    localStorage.setItem('user', JSON.stringify(resp.data));
    state.users = resp.data;
    if(socketStore.socket === undefined || socketStore.socket == null || socketStore.socket.readyState === WebSocket.CLOSE) {
        socketStore.initializeSocket(state.users.id, state.users.nicheng, state.users.role)
    }
    Session.set(Key.userInfoKey, resp.data);
})


import { loadSlim } from 'tsparticles-slim';

const particlesOptions = {
  background: { color: { value: "#fff" } },
  fpsLimit: 60,
  particles: {
    color: { value: "#64b5f6" },
    links: { enable: true, color: "#64b5f6", distance: 150, opacity: 0.4, width: 1 },
    move: { enable: true, speed: 2, outModes: { default: "bounce" } },
    number: { value: 60, density: { enable: true, area: 800 } },
    opacity: { value: 0.5 },
    shape: { type: "circle" },
    size: { value: { min: 2, max: 5 } }
  },
  detectRetina: true
}

const particlesInit = async (engine: any) => {
  await loadSlim(engine)
}


</script>

<template>
  <div class="h-[calc(100vh-88px)] flex items-center justify-center relative overflow-hidden">
    <Particles
      id="tsparticles"
      :options="particlesOptions"
      :particlesInit="particlesInit"
      style="position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:0;"
    />  

      <el-container class="layout-container">

        <LayoutAside :type="users.type"></LayoutAside>


      <el-container direction="vertical">
          <LayoutHeader :id="users.id" :img="users.img" :uname="users.uname"></LayoutHeader>
          <LayoutMain></LayoutMain>
      </el-container>
    </el-container>
  </div>

</template>
<style scoped>
.particles-bg {
  position: fixed;
  left: 0; top: 0; width: 100vw; height: 100vh;
  z-index: 0;
  pointer-events: none;
  background: #fff;
}
</style>
