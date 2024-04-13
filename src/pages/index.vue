<template>
  <div class="index-content">
    <div class="center">
      <div class="footer">
        <el-button color="#626aef" round size="large" @click="gouse">快速开始</el-button>
        <el-button color="#000" round size="large" plain>使用文档</el-button>
      </div>
      <div class="content-text">
        <h1 id="animatedText" class="centerText">{{animatedTexts}}</h1>
        <h3 style="color: #fff;">旨在构建更加快速、专业、简洁的知识库</h3>
      </div>
    </div>
    <!-- <div class="right-ccontent">
      <img style="width: 18vw;" src="@/assets/static/ChatGPT.svg">
    </div> -->

    <!-- 配置背景 -->
    <div class="mdn-copying">
      <div class="circle-container1">
        <div class="node" v-for="(char,index) in circularTexts[0].split('')" :key="index" :data-text="char">{{ char }}</div>
      </div>
      <div class="circle-container2">
        <div class="node" v-for="(char,index) in circularTexts[1].split('')" :key="index" :data-text="char">{{ char }}</div>
      </div>
      <div class="circle-container3">
        <div class="node" v-for="(char,index) in circularTexts[2].split('')" :key="index" :data-text="char">{{ char }}</div>
      </div>
      <div class="circle-container4">
        <div class="node" v-for="(char,index) in circularTexts[3].split('')" :key="index" :data-text="char">{{ char }}</div>
      </div>
      <div class="circle-container5">
        <div class="node" v-for="(char,index) in circularTexts[4].split('')" :key="index" :data-text="char">{{ char }}</div>
      </div>
    </div>


    <!-- <div class="loading">
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
    </div> -->
  </div>
</template>

<script lang='ts' setup>
import { ref } from "vue";
import { useStore } from "vuex";
import { useRouter } from "vue-router";

const circularTexts = [
  '></><></><><></><></><></><></><></>',
  '../../  ../../ ../../ ../../ ../../',
  '{{{  }}}  {{{ }}} {{{{ }}}}  {{ }} ',
  '+++++  +++++  +++++  +++++  +++++  +++++  +++++  ++++++ ',
  '//////////// //////////// /////////'
]

const store = useStore();
const router = useRouter();
let animatedTexts = ref<string>('');
const text = "个性化知识库系统";

let index = 0;

function typeWriter() {
  if (index < text.length) {
    animatedTexts.value += text.charAt(index);
    index++;
    setTimeout(typeWriter, 100); // 控制速度，每500毫秒显示一个字符
  }
}

typeWriter();

const gouse = () => {
  const is_login = localStorage.getItem("jwt_token");
  if(is_login) {// 已经存在token并且没有过期就自动登录
        store.commit("user/updateToken", is_login)
        store.dispatch("user/getinfo", {
          success(rse) {
            router.push('/chat')
          },
          error(error) {
            router.push("/login")  
          }
        })
    } else {
      router.push("/login")
    }
}

</script>

<style lang="less" scoped>
.display-flex {
  display: flex;
}

.test{
  background-color: #2e57f9;
}

.index-content {
  user-select: none;
  display: flex;
  justify-content: space-between;
  min-height: calc(100vh - 7.7vh);
  overflow: hidden;
  /* background: linear-gradient(to top right,#c6e2fc,#fbc7ff); */
  background-color: #000;
  .center {
    display: flex;
    flex-direction: column-reverse;
    margin-bottom: 23vh;
    margin-left: 10vw;
    .footer {
      display: flex;
      align-items: start;
      .el-button{
        font-size: 16px;
        letter-spacing: 1.5px;
      }
    }

    .content-text {
      display: flex;
      flex-direction: column;
      align-items: start;
      margin-bottom: 1.5vh;
      letter-spacing: 1.5px;
    }
  }
  .right-ccontent {
    margin-top: 5vw;
    margin-right: 5vw;
  }
}

.centerText {
  color: #FFF;
  padding-right: 0.1em;
  border-right: 0.1em solid #FFF; /* 光标效果 */
  white-space: nowrap; /* 禁止换行 */
}

/* 背景处理 */
@itemSize: 1vw;// 字体大小
@radius1: 11vw;
@radius2: 18vw;
@radius3: 25vw;
@radius4: 35vw;
@radius5: 47vw;
@circleDeg: 1deg;

.mdn-copying {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-right: 27%;
}

.circle-container1 {
  position: absolute;
  top: calc(@radius5 / 2 - @radius1 / 2);
  width: @radius1;
  height: @radius1;
  border-radius: 50%;
  animation: circle-rotate 30s infinite linear;
  .node {
    color: #fff;
    position: absolute;
    width: @itemSize;
    height: @itemSize;
    left: 50%;
    top: 0px;
    margin-left: calc(-@itemSize / 2);
    margin-top: calc(-@itemSize / 2);
    transform-origin: center (@radius1/2 + @itemSize/2);// 变换的原点位于元素的中心位置。

    .loop (@i) when (@i > 0) {
      &:nth-child(@{i}) {
        transform: rotate(calc(@pDeg * (@i - 1)));
      }
      .loop(@i - 1);
    }
    .loop(@n);
  }
}
.circle-container2 {
  font-size: 18px;
  position: absolute;
  top: calc(@radius5 / 2 - @radius2 / 2);
  width: @radius2;
  height: @radius2;
  border-radius: 50%;
  animation: circle-rotate2 20s infinite linear;
  .node {
    color: #fff;
    position: absolute;
    width: @itemSize;
    height: @itemSize;
    left: 50%;
    top: 0px;
    margin-left: calc(-@itemSize / 2);
    margin-top: calc(-@itemSize / 2);
    transform-origin: center (@radius2/2 + @itemSize/2);// 变换的原点位于元素的中心位置。

    .loop (@i) when (@i > 0) {
      &:nth-child(@{i}) {
        transform: rotate(calc(@pDeg * (@i - 1)));
      }
      .loop(@i - 1);
    }
    .loop(@n);
  }
}
.circle-container3 {
  font-size: 20px;
  position: absolute;
  top: calc(@radius5 / 2 - @radius3 / 2);
  width: @radius3;
  height: @radius3;
  border-radius: 50%;
  animation: circle-rotate 30s infinite linear;
  .node {
    color: #fff;
    position: absolute;
    width: @itemSize;
    height: @itemSize;
    left: 50%;
    top: 0px;
    margin-left: calc(-@itemSize / 2);
    margin-top: calc(-@itemSize / 2);
    transform-origin: center (@radius3/2 + @itemSize/2);// 变换的原点位于元素的中心位置。

    .loop (@i) when (@i > 0) {
      &:nth-child(@{i}) {
        transform: rotate(calc(@pDeg * (@i - 1)));
      }
      .loop(@i - 1);
    }
    .loop(@n);
  }
}
.circle-container4 {
  font-size: 20px;
  position: absolute;
  top: calc(@radius5 / 2 - @radius4 / 2);
  width: @radius4;
  height: @radius4;
  border-radius: 50%;
  animation: circle-rotate2 40s infinite linear;
  .node {
    color: #fff;
    position: absolute;
    width: @itemSize;
    height: @itemSize;
    left: 50%;
    top: 0px;
    margin-left: calc(-@itemSize / 2);
    margin-top: calc(-@itemSize / 2);
    transform-origin: center (@radius4/2 + @itemSize/2);// 变换的原点位于元素的中心位置。

    .loop (@i) when (@i > 0) {
      &:nth-child(@{i}) {
        transform: rotate(calc(@pDeg * (@i - 1)));
      }
      .loop(@i - 1);
    }
    .loop(@n);
  }
}
.circle-container5 {
  font-size: 25px;
  position: absolute;
  width: @radius5;
  height: @radius5;
  border-radius: 50%;
  animation: circle-rotate 50s infinite linear;
  .node {
    color: #fff;
    position: absolute;
    width: @itemSize;
    height: @itemSize;
    left: 50%;
    top: 0px;
    margin-left: calc(-@itemSize / 2);
    margin-top: calc(-@itemSize / 2);
    transform-origin: center (@radius5/2 + @itemSize/2);// 变换的原点位于元素的中心位置。

    .loop (@i) when (@i > 0) {
      &:nth-child(@{i}) {
        transform: rotate(calc(@pDeg * (@i - 1)));
      }
      .loop(@i - 1);
    }
    .loop(@n);
  }
}



@keyframes circle-rotate {
  from {
    transform: rotate(0deg); /* 起始角度 */
  }
  to {
    transform: rotate(360deg); /* 结束角度 */
  }
}
@keyframes circle-rotate2 {
  from {
    transform: rotate(0deg); /* 起始角度 */
  }
  to {
    transform: rotate(-360deg); /* 结束角度 */
  }
}


 @ballSize: 1vw; /*小球的尺寸 */
 @containerSize: 20vw; /*容器的尺寸*/
 @n: 36;/** 数量 */
 @pDeg: 360deg/@n;
 @duration: 2.5s; /**持续的时间 */

 .loading {
    width: @containerSize;
    height: @containerSize;
    margin: 50px 50px;
    position: relative;
    border-radius:50%;
    .dot {
      position: absolute;
      left: 50%;
      top: 0;
      width: @ballSize;
      height: @ballSize;
      margin-left: calc(-@ballSize / 2);
      margin-top: calc(-@ballSize / 2);
      transform-origin: center (@containerSize/2 + @ballSize/2);
      perspective: 70px;
      transform-style: preserve-3d;
      .loop (@i) when (@i > 0) {
        &:nth-child(@{i}) {
          transform: rotate(calc(@pDeg * (@i - 1)));
          &::before,
          &::after {
            animation-delay: calc(-@duration / @n * (@i - 1) * 6);
          }
        }
        .loop(@i - 1);
      }
      .loop(@n);

      &::before,&::after {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        width: @ballSize;
        height: @ballSize;
        border-radius: 50%;
      }

      &::before {
        top: -100%;
        background: #5ff45a;
       // box-shadow: 0 0 calc(@ballSize/2) 0.5px #6eff69;

        animation: rotate-black @duration infinite;
        @keyframes rotate-black {
          0% {
            animation-timing-function: ease-in;
          }
          25% {
            transform: translate3d(0, 100%, @ballSize); //向上移动一个身位
            animation-timing-function: ease-out;
          }
          50% {
            transform: translate3d(0, 200%, 0); // 向下移动两个身位
            animation-timing-function: ease-in;
          }
          75% {
            transform: translate3d(0, 100%, -@ballSize); // 回到原点
            animation-timing-function: ease-out;
          }
        }
      }
      &::after {
        top: 100%;
        background: #FFF;
       // box-shadow: 0 0 calc(@ballSize/2) 0.5px #ebeaea;

        animation: rotate-white @duration infinite;
        @keyframes rotate-white {
          0% {
            animation-timing-function: ease-in;
          }
          25% {
            transform: translate3d(0, -100%, -@ballSize); // 向下移动一个身位
            animation-timing-function: ease-out;
          }
          50% {
            transform: translate3d(0, -200%, 0);
            animation-timing-function: ease-in;
          }
          75% {
            transform: translate3d(0, -100%, @ballSize);
            animation-timing-function: ease-out;
          }
        }
      }
    }
  }

</style>