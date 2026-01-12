<template>
  <div class="login-page" :class="{ 'slide-up': isSlideUp }">
    <!-- 左侧背景图和内容 -->
    <div class="login-left" :style="{ backgroundImage: `url('${backgroundUrl}')` }">
      <div class="login-left-content">
        <div class="login-card">
          <div class="login-card-title">SAY HELLO</div>
          <div class="login-card-main">CREATE ACCOUNT</div>
          <div class="login-card-desc">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Est natus facere aperiam! Tenetur maiores dolore a quod pariatur ut voluptates quae saepe ea quasi laudantium, iste molestias inventore fuga assumenda.
          </div>
        </div>
      </div>
    </div>
    <!-- 右侧表单 -->
    <div class="login-right">
      <transition name="login-vertical-slide">
        <div v-if="!showRegister" class="login-form-wrapper">
          <div class="text-center mb-10">
            <div class="w-20 h-20 mx-auto mb-6 rounded-2xl bg-blue-600/10 flex items-center justify-center">
              <i class="fas fa-graduation-cap text-3xl text-blue-600"></i>
            </div>
            <h1 class="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-3">基于Spark的旅游景点数据分析系统的设计与实现</h1>
            <p class="text-gray-200" style="color: black;">欢迎使用基于Spark的旅游景点数据分析系统的设计与实现管理系统</p>
          </div>
          <form @submit.prevent="handleSubmit" class="space-y-6">
            <div class="relative group">
              <i class="fas fa-user absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors"></i>
              <input
                      type="text"
                      v-model="loginData.username"
                      class="w-full pl-10 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm transition-all hover:bg-gray-50/80"
                      placeholder="请输入账号"
              >
            </div>
            <div class="relative group">
              <i class="fas fa-lock absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors"></i>
              <input
                      :type="showPassword ? 'text' : 'password'"
                      v-model="loginData.password"
                      class="w-full pl-10 pr-12 py-3.5 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm transition-all hover:bg-gray-50/80"
                      placeholder="请输入密码"
              >
              <button
                      type="button"
                      @click="togglePassword"
                      class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600 transition-colors"
              >
                <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
              </button>
            </div>
            <div class="flex space-x-4">
              <div class="relative group flex-1">
                <i class="fas fa-shield-alt absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors"></i>
                <input
                        type="text"
                        v-model="formData.captcha"
                        maxlength="4"
                        class="w-full pl-10 pr-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm transition-all hover:bg-gray-50/80"
                        placeholder="请输入验证码"
                >
                <div v-if="captchaError" class="absolute -bottom-6 left-0 text-red-500 text-xs">验证码错误，请重新输入</div>
              </div>
              <div
                      ref="captchaRef"
                      @click="refreshCaptcha"
                      class="w-32 h-[46px] rounded-xl bg-gray-100 relative overflow-hidden cursor-pointer flex items-center justify-center"
              >
                <div class="relative">
                  <span
                          v-for="(char, index) in captchaCode"
                          :key="index"
                          :style="{
                                  color: getRandomColor(),
                                  transform: `rotate(${Math.random() * 30 - 15}deg)`,
                                  marginRight: '4px',
                                  display: 'inline-block',
                                  userSelect: 'none'
                                  }"
                          class="text-xl font-bold"
                  >{{ char }}</span>
                </div>
                <!-- 干扰线 -->
                <div
                        v-for="n in 3"
                        :key="n"
                        :style="{
                                position: 'absolute',
                                width: '100%',
                                height: '2px',
                                background: getRandomColor(),
                                top: `${Math.random()} * 100}%`,
                                left: 0,
                                transform: `rotate(${Math.random() * 360}deg)`
                                }"
                ></div>
                <!-- 干扰点 -->
                <div
                        v-for="n in 20"
                        :key="`dot-${n}`"
                        :style="{
                                position: 'absolute',
                                width: '2px',
                                height: '2px',
                                background: getRandomColor(),
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                                borderRadius: '50%'
                                }"
                ></div>
              </div>
            </div>
            <div class="space-y-3">
              <label class="block text-sm font-medium text-gray-600 mb-2">选择角色</label>
              <div class="flex space-x-6 bg-gray-50/50 p-3 rounded-xl border border-gray-200">
                <span v-for="item in menus" v-bind:key="item.roleName">
                  <label class="flex items-center space-x-2 cursor-pointer" v-if="item.roleName!='游客'">
                    <input
                            type="radio"
                            :value="item.roleName"
                            v-model="loginData.role"
                            class="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    >
                    <span class="text-sm text-gray-700">{{item.roleName}}</span>
                  </label>
                </span>
              </div>
            </div>
            <div class="space-y-4">
              <button
                      type="submit"
                      :disabled="!isFormValid"
                      class="!rounded-button w-full py-3.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium transition-all duration-300 shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 whitespace-nowrap transform hover:-translate-y-0.5"
                      :class="{'opacity-70 cursor-not-allowed': !isFormValid}"
              >
                <i class="fas fa-sign-in-alt mr-2"></i>登录
              </button>
              <div class="flex gap-4">
                <button
                        type="button"
                        @click="openRegister('yonghu')"
                        class="register-btn !rounded-button flex-1 py-3 border border-gray-200 text-gray-600 font-medium hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 whitespace-nowrap"
                >
                  <i class="fas fa-user-graduate mr-1"></i>用户注册
                </button>
              </div>
            </div>
          </form>
        </div>
      </transition>
      <transition name="register-vertical-slide">
        <div v-if="showRegister" class="register-form-wrapper">
          <Register :tableName="registerTableName" @back="backToLogin"/>
        </div>
      </transition>
    </div>
  </div>
</template>
<script lang="ts" setup>
  import { ref, reactive,computed, toRefs,defineAsyncComponent,onMounted } from 'vue';
  import { isUsername, isPassword } from '@/utils/validate';
  import { useAuthStore } from '@/stores/auth';
  import { useRouter, useRoute } from 'vue-router';
  import { Session } from '@/utils/storage';
  import type { FormRules } from 'element-plus/es/components/form/src/types';
  import menu from "@/utils/menu";
  import {notify,confirm} from '@/utils/element';
  const Register=defineAsyncComponent(()=>import('@/views/login/register.vue'));
  import banner1 from "@/assets/banner1.jpg"
  const authStore = useAuthStore();

  const router = useRouter();
  const route = useRoute();

  const formRef = ref();

  const state = reactive({
    loading: false,
    registerloading:false,
    loginData: {
      username: '',
      password: '',
      role:''
    } as LoginData,
    tableName:''
  });

  const menus = menu.list();

  const { loading, loginData,tableName } = {...toRefs(state)};
  const RegisterRef=ref();
  const showRegister = ref(false);
  const registerTableName = ref('yonghu'); // 记录注册类型
  function openRegister(tableName: string) {
    registerTableName.value = tableName;
    showRegister.value = true;
  }
  function backToLogin() {
    showRegister.value = false;
  }
  const backgroundUrl = banner1;
  const showPassword = ref(false);
  const formData = ref({

    captcha: ''
  });
  const captchaRef = ref<HTMLDivElement | null>(null);
  const captchaCode = ref('');
  const captchaError = ref(false);
  const getRandomChar = () => {
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    return chars[Math.floor(Math.random() * chars.length)];
  };
  const getRandomColor = () => {
    const colors = ['#4299e1', '#48bb78', '#ed8936', '#ed64a6', '#667eea'];
    return colors[Math.floor(Math.random() * colors.length)];
  };
  const generateCaptcha = () => {
    let code = '';
    for (let i = 0; i < 4; i++) {
      code += getRandomChar();
    }
    return code;
  };
  const refreshCaptcha = () => {
    captchaCode.value = generateCaptcha();
    captchaError.value = false;
    formData.value.captcha = '';
  };
  onMounted(() => {
    refreshCaptcha();
  });
  const isFormValid = computed(() => {
    return state.loginData.username &&
            state.loginData.password &&
            state.loginData.role &&
            formData.value.captcha;
  });
  const togglePassword = () => {
    showPassword.value = !showPassword.value;
  };
  const isSlideUp = ref(false);
  const handleSubmit =async () => {
    if (!isFormValid.value) return;
    if (formData.value.captcha.toUpperCase() !== captchaCode.value) {
      captchaError.value = true;
      refreshCaptcha();
      return;
    }
    captchaError.value = false;

    for (let i = 0; i < menus.length; i++) {
      if (menus[i].roleName == loginData.value.role) {
        state.tableName = menus[i].tableName;
      }
    }

    const res = await authStore.userLogin(state.loginData,`${state.tableName}/login`);
    // console.log('submitForm', res);
    // 跳转到来源地址  login?redirect=/home
    Session.set("tableName",state.tableName);
    Session.set("role", state.loginData.role);
    Session.set("adminName", state.loginData.username);
    isSlideUp.value = true;
    setTimeout(() => {
      router.replace({path: <string>route.query?.redirect || '/home'});
    }, 700);
  };

</script>
<style scoped>
  .login-page {
    display: flex;
    min-height: 100vh;
    width: 100vw;
    background: #f5f6fa;
    transition: transform 0.7s cubic-bezier(.77,0,.18,1), opacity 0.7s;
    will-change: transform, opacity;
  }
  .login-page.slide-up {
    transform: translateY(-100vh);
    opacity: 0;
    pointer-events: none;
  }
  .login-left {
    flex: 1.2;
    position: relative;
    background-size: cover;
    background-position: center;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .login-left::before {
    content: "";
    position: absolute;
    inset: 0;
    /* 先加一层白色半透明，再加一层黑色半透明，营造柔和亮度 */
    background:
      linear-gradient(rgba(255,255,255,0.18), rgba(255,255,255,0.18)),
      linear-gradient(rgba(0,0,0,0.22), rgba(0,0,0,0.22));
    z-index: 1;
  }
  .login-left-content {
    position: relative;
    z-index: 2;
    color: #fff;
    text-align: center;
    margin: 0 auto;
  }
  .login-right {
    flex: 0.5;
    background: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 400px;
    box-shadow: -2px 0 16px 0 rgba(0,0,0,0.04);
    position: relative;
    overflow: hidden;
  }
  .login-form-wrapper {
    width: 100%;
    max-width: 360px;
    margin: 0 auto;
  }
  @media (max-width: 900px) {
    .login-page {
      flex-direction: column;
    }
    .login-left, .login-right {
      min-width: 0;
      width: 100%;
      min-height: 300px;
    }
    .login-right {
      min-height: 400px;
    }
  }
  .bg-white\/90 {
    background-color: rgba(255, 255, 255, 0.9);
  }
  input[type="number"]::-webkit-inner-spin-button,
  input[type="number"]::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
  input[type="radio"]:checked {
    background-color: #2563eb;
    border-color: #2563eb;
  }
  input[type="checkbox"]:checked {
    background-color: #2563eb;
    border-color: #2563eb;
  }
  .login-card-title {
    font-size: 1.1rem;
    font-weight: 600;
    letter-spacing: 2px;
    color: #fff;
    margin-bottom: 18px;
    text-transform: uppercase;
    opacity: 0.85;
  }
  .login-card-main {
    font-size: 2.6rem;
    font-weight: bold;
    color: #fff;
    margin-bottom: 22px;
    letter-spacing: 1px;
    text-shadow: 0 2px 8px rgba(0,0,0,0.10);
  }
  .login-card-desc {
    color: #fff;
    font-size: 1.08rem;
    line-height: 1.7;
    opacity: 0.92;
  }
  .login-card {
    position: relative;
    z-index: 2;
    background: rgba(0,0,0,0.25); /* 更接近截图的深色半透明 */
    border-radius: 18px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.12);
    border: 2px solid #ffffff; /* 红色边框 */
    padding: 48px 36px 36px 36px;
    max-width: 480px;
    width: 100%;
    margin: 0 auto;
    text-align: center;
  }
  /* 主按钮 */
  .login-form-wrapper button[type="submit"],
  .login-form-wrapper .main-btn {
    width: 100%;
    padding: 14px 0;
    border-radius: 12px;
    background: linear-gradient(90deg, #2563eb 0%, #1e40af 100%);
    color: #fff;
    font-size: 1.1rem;
    font-weight: 600;
    border: none;
    box-shadow: 0 4px 16px 0 rgba(37,99,235,0.10);
    transition: background 0.2s, box-shadow 0.2s, transform 0.1s;
    cursor: pointer;
    margin-bottom: 12px;
    letter-spacing: 1px;
  }

  .login-form-wrapper button[type="submit"]:hover:not(:disabled),
  .login-form-wrapper .main-btn:hover:not(:disabled) {
    background: linear-gradient(90deg, #1e40af 0%, #2563eb 100%);
    box-shadow: 0 6px 24px 0 rgba(37,99,235,0.16);
    transform: translateY(-2px) scale(1.02);
  }

  .login-form-wrapper button[type="submit"]:disabled,
  .login-form-wrapper .main-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  /* 注册按钮、次按钮 */
  .login-form-wrapper .register-btn,
  .login-form-wrapper .secondary-btn {
    padding: 12px 0;
    border-radius: 12px;
    border: 1.5px solid #e5e7eb;
    background: #f5f7fa;
    color: #2563eb;
    font-weight: 600;
    transition: background 0.2s, border 0.2s, color 0.2s;
    box-shadow: 0 2px 8px 0 rgba(37,99,235,0.04);
    cursor: pointer;
    width: 100%;
    margin-bottom: 12px;
    letter-spacing: 1px;
  }

  .login-form-wrapper .register-btn:hover,
  .login-form-wrapper .secondary-btn:hover {
    background: #e0e7ff;
    border-color: #2563eb;
    color: #1e40af;
  }

  /* 登录表单垂直向上滑出 */
  .login-vertical-slide-enter-active, .login-vertical-slide-leave-active {
    transition: transform 0.5s cubic-bezier(.77,0,.18,1), opacity 0.5s;
    position: absolute;
    width: 100%;
  }
  .login-vertical-slide-enter-from {
    opacity: 0;
    transform: translateY(-100%);
  }
  .login-vertical-slide-enter-to {
    opacity: 1;
    transform: translateY(0);
  }
  .login-vertical-slide-leave-from {
    opacity: 1;
    transform: translateY(0);
  }
  .login-vertical-slide-leave-to {
    opacity: 0;
    transform: translateY(-100%);
  }

  /* 注册表单垂直从下向上滑入，返回时向下滑出 */
  .register-vertical-slide-enter-active, .register-vertical-slide-leave-active {
    transition: transform 0.5s cubic-bezier(.77,0,.18,1), opacity 0.5s;
    position: absolute;
    width: 100%;
  }
  .register-vertical-slide-enter-from {
    opacity: 0;
    transform: translateY(100%);
  }
  .register-vertical-slide-enter-to {
    opacity: 1;
    transform: translateY(0);
  }
  .register-vertical-slide-leave-from {
    opacity: 1;
    transform: translateY(0);
  }
  .register-vertical-slide-leave-to {
    opacity: 0;
    transform: translateY(100%);
  }
</style>