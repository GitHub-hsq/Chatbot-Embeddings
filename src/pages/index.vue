<template>
  <h1>这是主页</h1>
</template>

<script lang='ts' setup>
import axios from 'axios';

axios.post('http://localhost:3000/user/account/info/', null, {
  params: {
    username: '唐北辰宇',
    password: 'TBC110',
    confirmedPassword: 'TBC110'
  }
})
.then(function (response) {
  console.log(response);
})
.catch(function (error) {
  console.log(error);
});

// axios.get('http://localhost:3000/user/account/info/', {
//   headers: {
//     Authorization: "Bearer " + "eyJhbGciOiJIUzI1NiJ9.eyJqdGkiOiJmNDA3YTQyMWUxYjQ0OGYzODNhODFlZGE1N2NlODBhNCIsInN1YiI6IjEiLCJpc3MiOiJzZyIsImlhdCI6MTcxMDQ2NzczMSwiZXhwIjoxNzExNjc3MzMxfQ.12BXt-5iv6aeVPKhWBGPkWKN4qLFJiPLxPbVgU1C2nQ"
//   }
// })
// .then(function (response) {
//   console.log(response);
// })
// .catch(function (error) {
//   console.log(error);
// });

</script>

<style scoped>

</style>