<script setup lang="ts">
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap';
import NavBar from './components/NavBar.vue';
import { useStore } from "vuex";


const store = useStore();

(()=> {
    const jwt_token = localStorage.getItem("jwt_token");
    if(jwt_token) {
        store.commit("user/updateToken", jwt_token)
        store.dispatch("user/getinfo", {
            success(rse) {
              
            },
            error(error) {
                
            }
        })
    }
})()

</script>

<template>
  <NavBar />
  <router-view />
</template>

<style scoped>

.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
