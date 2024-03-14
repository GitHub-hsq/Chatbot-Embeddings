<template>
    <div style="background-image: url('../assets/images/preview.jpg'); width: 100vw;">
        <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
            <div class="container">
                <a class="navbar-brand" href="#">King of Bots</a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNavDropdown">
                    <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                        <li class="nav-item">
                        <a class="nav-link active" aria-current="page" href="#">对战</a>
                        </li>
                        <li class="nav-item">
                        <a class="nav-link" href="#">对局列表</a>
                        </li>
                        <li class="nav-item">
                        <a class="nav-link" href="#">排行榜</a>
                        </li>
                    </ul>
                    <ul class="navbar-nav">
                        <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            Dropdown link
                        </a>
                        <ul class="dropdown-menu" aria-labelledby="navbarDropdown">
                            <li><a class="dropdown-item" href="#">我的bot</a></li>
                            <li><a class="dropdown-item" href="#">个人信息</a></li>
                            <li><a class="dropdown-item" href="#">退出登录</a></li>
                        </ul>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
        <div class="card" style="width: 100%;">
            <img src="../assets/images/preview.jpg" class="card-img-top" alt="加载失败">
        </div>
    </div>
    
</template>

<script lang="ts" setup>


</script>

<style scoped>

</style>