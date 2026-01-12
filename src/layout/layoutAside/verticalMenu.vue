<script setup lang="ts" name="LayoutVerticalMenu">
import { useRoute, useRouter } from 'vue-router'
import { useLayoutConfigStore } from '@/stores/layoutConfig'
import { toRaw } from "@vue/reactivity";
import { storeToRefs } from 'pinia';
import menu from '@/utils/menu'
import { Session } from '@/utils/storage';
import { reactive, toRefs, ref } from 'vue';
const route = useRoute();
const router = useRouter();
const layoutConfig = useLayoutConfigStore();
const { isCollapse } = storeToRefs(layoutConfig);
//  console.log('isCollapse',isCollapse.value);

const props = defineProps<{
  type: number
}>();


const state = reactive({
  menuList: [] as any[],
  dynamicMenuRoutes: [] as any[],
  role: '',
  icon: [
    'ele-Calendar',
    'ele-Box',
    'ele-Money',
    'ele-Refrigerator',
    'ele-Cpu',
    'ele-Football',
    'ele-Brush',
    'ele-Suitcase',
    'ele-Monitor',
    'ele-BrushFilled',
    'ele-DataBoard',
    'ele-DataLine',
    'ele-Reading',
    'ele-FirstAidKit',
    'ele-ScaleToOriginal',
    'ele-ShoppingTrolley',
    'ele-Timer',
    'ele-Sunset',
    'ele-SwitchFilled',
    'ele-Dish',
    'ele-Dessert',
    'ele-Burger',
    'ele-GobletSquare',
    'ele-Cherry',

  ]
})

const { menuList, dynamicMenuRoutes, role, icon } = { ...toRefs(state) };
const menus = menu.list()
state.menuList = toRaw(menus);
console.log("菜单", state.menuList);

state.role = Session.get('role')
function menuHandler(name: any) {
  // console.log("跳转页面:"+name);

  name = '/' + name
  router.push(name)
}


const showUserMenu = ref(false);
const submenuOpen = ref({
  pets: true,
  appointments: false
});

const toggleSubmenu = (menu: string) => {
  submenuOpen.value[menu as keyof typeof submenuOpen.value] = !submenuOpen.value[menu as keyof typeof submenuOpen.value];
};

</script>

<template>
  <!-- 左侧菜单 -->
  <aside class="fixed left-0 top-16 bottom-0 w-56 h-[calc(100vh-4rem)] z-10 bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 relative">
    <!-- 装饰性光效 -->
    <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 animate-pulse"></div>
    <div class="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-transparent via-purple-400/30 to-transparent"></div>
    <!-- 菜单内容滚动 -->
    <nav class="relative py-6 px-4 overflow-y-auto h-full">
      <!-- 菜单标题 -->
      <div class="mb-8 px-4">
        <h2 class="text-white/80 text-sm font-semibold uppercase tracking-wider">导航菜单</h2>
        <div class="mt-2 w-12 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"></div>
      </div>
      <span v-for="(item, index) in menuList" :key="item.roleName">
        <span v-if="role == item.roleName">
          <!-- 首页菜单项 -->
          <a
            style="cursor:pointer"
            @click="menuHandler('home')"
            :class="[
              'group flex items-center px-4 py-3 mb-3 relative overflow-hidden rounded-xl transition-all duration-300',
              route.path === '/home'
                ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg ring-2 ring-pink-400/60'
                : 'text-white/70 hover:text-white hover:bg-gradient-to-r hover:from-pink-500/20 hover:to-purple-500/20 hover:shadow-lg hover:shadow-pink-500/25 border border-transparent hover:border-pink-500/30'
            ]"
          >
            <div class="absolute inset-0 bg-gradient-to-r from-pink-500/0 via-pink-500/10 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div class="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-pink-500 to-purple-500 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 rounded-r-full"></div>
            <div class="relative mr-3 p-2 rounded-lg bg-gradient-to-br from-pink-500/20 to-purple-500/20 group-hover:from-pink-500/40 group-hover:to-purple-500/40 transition-all duration-300">
              <i class="fas fa-home text-pink-400 group-hover:text-pink-300 transition-colors duration-300"></i>
            </div>
            <span class="relative font-medium text-base">
              <span class="relative">首页</span>
              <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500 group-hover:w-full transition-all duration-300 rounded-full"></span>
            </span>
            <div class="absolute right-2 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-pink-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:animate-pulse"></div>
          </a>
          <!-- 个人中心菜单项 -->
          <a
            style="cursor:pointer"
            @click="menuHandler('center')"
            :class="[
              'group flex items-center px-4 py-3 mb-3 relative overflow-hidden rounded-xl transition-all duration-300',
              route.path === '/center'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg ring-2 ring-cyan-400/60'
                : 'text-white/70 hover:text-white hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-blue-500/20 hover:shadow-lg hover:shadow-cyan-500/25 border border-transparent hover:border-cyan-500/30'
            ]"
          >
            <div class="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div class="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-cyan-500 to-blue-500 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 rounded-r-full"></div>
            <div class="relative mr-3 p-2 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 group-hover:from-cyan-500/40 group-hover:to-blue-500/40 transition-all duration-300">
              <i class="fas fa-user-circle text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300"></i>
            </div>
            <span class="relative font-medium text-base">
              <span class="relative">个人中心</span>
              <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 group-hover:w-full transition-all duration-300 rounded-full"></span>
            </span>
            <div class="absolute right-2 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:animate-pulse"></div>
          </a>
          <!-- 修改密码菜单项 -->
          <a
            style="cursor:pointer"
            @click="menuHandler('updatePassword')"
            :class="[
              'group flex items-center px-4 py-3 mb-3 relative overflow-hidden rounded-xl transition-all duration-300',
              route.path === '/updatePassword'
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg ring-2 ring-orange-400/60'
                : 'text-white/70 hover:text-white hover:bg-gradient-to-r hover:from-orange-500/20 hover:to-red-500/20 hover:shadow-lg hover:shadow-orange-500/25 border border-transparent hover:border-orange-500/30'
            ]"
          >
            <div class="absolute inset-0 bg-gradient-to-r from-orange-500/0 via-orange-500/10 to-red-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div class="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-orange-500 to-red-500 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 rounded-r-full"></div>
            <div class="relative mr-3 p-2 rounded-lg bg-gradient-to-br from-orange-500/20 to-red-500/20 group-hover:from-orange-500/40 group-hover:to-red-500/40 transition-all duration-300">
              <i class="fas fa-key text-orange-400 group-hover:text-orange-300 transition-colors duration-300"></i>
            </div>
            <span class="relative font-medium text-base">
              <span class="relative">修改密码</span>
              <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-red-500 group-hover:w-full transition-all duration-300 rounded-full"></span>
            </span>
            <div class="absolute right-2 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-orange-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:animate-pulse"></div>
          </a>
          <!-- 动态菜单项 -->
          <span v-for="(menu, index) in item.backMenu" :key="menu.menu">
            <a
              style="cursor:pointer"
              v-for="(child, sort) in menu.child"
              :key="sort"
              @click="menuHandler(child.tableName)"
              :class="[
                'group flex items-center px-4 py-3 mb-3 relative overflow-hidden rounded-xl transition-all duration-300',
                route.path === '/' + child.tableName
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg ring-2 ring-emerald-400/60'
                  : 'text-white/70 hover:text-white hover:bg-gradient-to-r hover:from-emerald-500/20 hover:to-teal-500/20 hover:shadow-lg hover:shadow-emerald-500/25 border border-transparent hover:border-emerald-500/30'
              ]"
            >
              <div class="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/10 to-teal-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div class="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-emerald-500 to-teal-500 transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 rounded-r-full"></div>
              <div class="relative mr-3 p-2 rounded-lg bg-gradient-to-br from-emerald-500/20 to-teal-500/20 group-hover:from-emerald-500/40 group-hover:to-teal-500/40 transition-all duration-300">
                <i class="text-emerald-400 group-hover:text-emerald-300 transition-colors duration-300">
                  <SvgIcon :name="icon[index]" />
                </i>
              </div>
              <span class="relative font-medium text-base">
                <span class="relative">{{ child.menu }}</span>
                <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 group-hover:w-full transition-all duration-300 rounded-full"></span>
              </span>
              <div class="absolute right-2 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-emerald-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:animate-pulse"></div>
            </a>
          </span>
        </span>
      </span>
    </nav>
  </aside>
</template>

<style scoped>
/* 自定义动画 */
@keyframes glow {
  0%, 100% { box-shadow: 0 0 5px rgba(236, 72, 153, 0.5); }
  50% { box-shadow: 0 0 20px rgba(236, 72, 153, 0.8), 0 0 30px rgba(236, 72, 153, 0.6); }
}

.glow-effect {
  animation: glow 2s ease-in-out infinite alternate;
}

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 4px;
}

::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(to bottom, #ec4899, #8b5cf6);
  border-radius: 2px;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(to bottom, #f472b6, #a78bfa);
}

/* 菜单项悬浮效果增强 */
.group:hover {
  transform: translateX(4px);
}

/* 图标悬浮效果 */
.group:hover .fas,
.group:hover .svg-icon {
  transform: scale(1.1) rotate(5deg);
}

/* 文字悬浮效果 */
.group:hover span {
  text-shadow: 0 0 8px rgba(255, 255, 255, 0.5);
}
</style>