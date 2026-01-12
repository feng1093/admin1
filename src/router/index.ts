import {createRouter, createWebHistory, createWebHashHistory} from 'vue-router'
import type {RouteRecordRaw} from 'vue-router';
import {Session} from '@/utils/storage';
import {Key} from '@/stores/auth';

export const dynamicRoutes: RouteRecordRaw[] = [
    {
        path: "/",
        name: "layout", // layout 的 children 数组为用户菜单页面的集合
        redirect: "/home",
        component: () => import('@/layout/index.vue'),
        children: [
            {
                path: "/home",
                name: "home",
                meta: {
                    hideInMenu: false, // 该菜单是否隐藏；true 为隐藏
                    title: "首页",
                    cache: true, // 为true，则缓存菜单
                    icon: "&#xe611;", // 图标
                },
                component: () => import("@/views/home.vue"),
            },
            {
                path: "/center",
                name: "center",
                meta: {
                    title: "个人信息",
                    icon: "&#xe90f;", // 图标
                },
                component: () => import("@/views/center.vue"),
            },
            {
                path: "/updatePassword",
                name: "updatePassword",
                meta: {
                    title: "修改密码",
                    icon: "&#xe90f;", // 图标
                },
                component: () => import("@/views/update-password.vue"),
            },
            {
                path: "/forum",
                name: "forum",
                meta: {
                    title: "我爱分享管理",
                    icon: "&#xe90f;", // 图标
                },
                component: () => import("@/views/forum/index.vue"),
            },
            {
                path: "/news",
                name: "news",
                meta: {
                    title: "公告",
                    icon: "&#xe90f;", // 图标
                },
                component: () => import("@/views/news/index.vue"),
            },
            {
                path: "/wodeshouzangguanli",
                name: "wodeshouzangguanli",
                meta: {
                    title: "我的收藏",
                    icon: "&#xe90f;", // 图标
                },
                component: () => import("@/views/storeup/index.vue"),
            },
            {
                path: "/jingdian",
                name: "jingdian",
                meta: {
                    title: "景点",
                    icon: "&#xe90f;", // 图标
                },
                component: () => import("@/views/jingdian/index.vue"),
            },
            {
                path: "/daping",
                name: "daping",
                meta: {
                    title: "可视化大屏",
                    icon: "&#xe7fc;", // 图标
                },
                component: () => import("@/views/daping/index.vue"),
            },
            {
                path: "/discussjingdian",
                name: "discussjingdian",
                meta: {
                    title: "景点评论",
                    icon: "&#xe90f;", // 图标
                },
                component: () => import("@/views/discussjingdian/index.vue"),
            },
            {
                path: "/fenlei",
                name: "fenlei",
                meta: {
                    title: "分类",
                    icon: "&#xe90f;", // 图标
                },
                component: () => import("@/views/fenlei/index.vue"),
            },
            {
                path: "/yuyuejilu",
                name: "yuyuejilu",
                meta: {
                    title: "预约记录",
                    icon: "&#xe90f;", // 图标
                },
                component: () => import("@/views/yuyuejilu/index.vue"),
            },
            {
                path: "/yonghu",
                name: "yonghu",
                meta: {
                    title: "用户",
                    icon: "&#xe90f;", // 图标
                },
                component: () => import("@/views/yonghu/index.vue"),
            },
            {
                path: "/config",
                name: "config",
                meta: {
                    title: "轮播图列表",
                    icon: "&#xe90f;", // 图标
                },
                component: () => import("@/views/config/index.vue"),
            },
            {
                path: '/401',
                name: 'NoPermission',
                component: () => import('@/views/error/401.vue'),
                meta: {
                    title: '401页面',
                    icon: 'ele-Warning',
                    cache: true,
                    hidden: false,
                }
            },
            {
                path: '/:path(.*)*', //  404匹配不存在的路由
                name: 'NotFound',
                component: () => import('@/views/error/404.vue'),
                meta: {
                    title: '未找到此页面',
                    cache: true,
                    hidden: true,
                }
            },

        ],
    },
    {
        path: '/login',
        name: 'Login',
        component: () => import('@/views/login/index.vue')
    }

]

const router = createRouter({
    // 参数获取的是 vite.config.ts 中base 属性值
    history: createWebHashHistory(),
    routes: dynamicRoutes,
});


router.beforeEach((to, from) => {
    // const token = localStorage.getItem('token');
    //用户未登录，且跳转的目标路由不是登陆页面：则跳转登录页面/login


    const token = Session.get(Key.accessTokenKey);
    console.log(token);
    if (!token && (to.path !== '/login')) {
        //通过return返回一个跳转的路由对象，重定向到指定路由
        //  return router.push({path:'/login'});
        //  return {path:'/login'}


        return {path: '/login'}


    }
    //已登录,正常进入目标路由
    return true;


})

// 路由后置守卫

export default router
