<script setup lang="ts">
    import { defineAsyncComponent,reactive,ref,toRefs,watch } from 'vue';
    import base from "@/utils/base";
    import { uploadImg } from '@/api/common/media';
    import request from "@/utils/request";
    import {notify} from '@/utils/element'
    import { Session } from '@/utils/storage';
    const Editor=defineAsyncComponent(()=>import('@/components/editor/index.vue'));
    const props = defineProps<{ tableName: string }>();
    const formRef=ref();
    const state=reactive({
        loadding:false,//加载框
        visible:false,//隐藏显示
        formData:{} as any,
                                                                                                                                                                                yonghuxingbieOptions: [],
                                                title:'注册',
        tableName:''
    })
    const initData={

    }
    const {
        loadding,
        visible,
        formData,
        title,
        tableName,
                                                                                                                                                                             yonghuxingbieOptions,
                                                } = {...toRefs(state)};
    // 监听 props.tableName 变化，赋值到 state.tableName
watch(
    () => props.tableName,
    (val) => {
        state.tableName = val;
    },
    { immediate: true }
);


    function open(tableName:string){

        state.tableName=tableName;
        state.visible=true;
    }


    const emit = defineEmits(['refresh']);

    const close=()=>{
        state.visible=false;
    }

    function submitForm(){
        formRef.value?.validate((valid:boolean)=>{

            if(!valid) return;
            state.loadding=true;
            request({
                url:`${state.tableName}/register`,
                method:'post',
                data:state.formData
            }).then(({data})=>{
                notify("注册成功",{type:'success'});
            state.loadding=false;
            close();

        })



        })

    }

    defineExpose({
        open
    })


                
               
               
               
               
               
               
                                               state.yonghuxingbieOptions= "男,女".split(',')
                            
                           async function handleUploadImg(options: any){
                // console.log('handleUploadImg', options);
                try {
                    loadding.value = true;
                    const form = new FormData();
                    form.append('file', options.file);
                    form.append('data', JSON.stringify({sourceType: 'goods_img'}));
                    // 开始上传
                    const data = await uploadImg(form);

                    // 上传成功 , 将上传成功的图片地址赋值回显出来
                    const name=base.get().url;
                    formData.value.touxiang = name+'upload/'+ data.file;
                } catch(e) {

                } finally {
                    loadding.value = false;
                }
            }

            
   
        


</script>

<template>
 <div class="text-center mb-10">
        <div class="w-20 h-20 mx-auto mb-6 rounded-2xl bg-blue-600/10 flex items-center justify-center">
            <i class="fas fa-graduation-cap text-3xl text-blue-600"></i>
        </div>
        <h1 class="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-3">
            商城项目</h1>
        <p class="text-gray-200" style="color: black;">欢迎使用商城项目</p>
    </div>
        <div v-loading="loadding">
            <el-form ref="formRef" :model="formData"
                     label-width="85px" label-right="right"
                     label-suffix=":" status-icon
            >
                                                                                                                                
                        <el-form-item  v-if="tableName=='yonghu'" label="账号" prop="zhanghao" :rules="{required: true, message: '账号为必填项！', trigger: 'blur'}">
                            <el-input v-model="formData.zhanghao" maxlength="30" clearable show-word-limit placeholder="请输入账号" />
                        </el-form-item>
                                                                                                                        

                                                        
                        <el-form-item  v-if="tableName=='yonghu'" label="密码" prop="mima" :rules="{required: true, message: '密码为必填项！', trigger: 'blur'}">
                            <el-input v-model="formData.mima" maxlength="30" clearable show-word-limit placeholder="请输入密码" />
                        </el-form-item>
                                                                                                                        

                                                        
                        <el-form-item  v-if="tableName=='yonghu'" label="手机号" prop="shoujihao" :rules="{required: true, message: '手机号为必填项！', trigger: 'blur'}">
                            <el-input v-model="formData.shoujihao" maxlength="30" clearable show-word-limit placeholder="请输入手机号" />
                        </el-form-item>
                                                                                                                        

                                                        
                        <el-form-item  v-if="tableName=='yonghu'" label="年龄" prop="nianling" :rules="{required: true, message: '年龄为必填项！', trigger: 'blur'}">
                            <el-input v-model="formData.nianling" maxlength="30" clearable show-word-limit placeholder="请输入年龄" />
                        </el-form-item>
                                                                                                                        

                                                        
                        <el-form-item  v-if="tableName=='yonghu'" label="身份证" prop="shenfenzheng" :rules="{required: true, message: '身份证为必填项！', trigger: 'blur'}">
                            <el-input v-model="formData.shenfenzheng" maxlength="30" clearable show-word-limit placeholder="请输入身份证" />
                        </el-form-item>
                                                                                                                        

                                                                                <el-form-item  v-if="tableName=='yonghu'" label="用户性别" prop="yonghuxingbie" :rules="{required: true, message: '用户性别为必选项！', trigger: 'blur'}">
                            <el-select
                                    v-model="formData.yonghuxingbie"
                                    clearable
                                    placeholder="请选择用户性别"
                                    style="width: 240px"
                            >
                                <el-option
                                        v-for="(item,index) in yonghuxingbieOptions"
                                        v-bind:key="index"
                                        :label="item"
                                        :value="item"
                                />
                            </el-select>
                        </el-form-item>

                                                                                <el-form-item  v-if="tableName=='yonghu'" label="头像" prop="touxiang" :rules="{required: true, message: '为必填项', trigger: 'blur'}">

                            <el-upload
                                    class="avatar-uploader"
                                    accept="image/png,image/jpg,image/jpeg"
                                    action="#"
                                    :show-file-list="false"
                                    :http-request="handleUploadImg"
                            >
                                <img style="width: 100px;height: 100px;" v-if="formData.touxiang" :src="formData.touxiang" class="avatar" />
                                <el-icon v-else class="avatar-uploader-icon"><ele-Plus /></el-icon>

                            </el-upload>
                        </el-form-item>


                                         


            </el-form>
            <el-row justify="center" class="mt10">
                <el-button @click="$emit('back')">取 消</el-button>
                <el-button @click="submitForm" type="primary">保 存</el-button>
            </el-row>
        </div>
</template>

<style lang="scss" scoped>
.avatar-uploader {
    border: 1px solid #e4e6e9
}

.avatar-uploader .el-upload {
    border: 1px dashed var(--el-border-color);
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
    border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 178px;
    height: 178px;
    text-align: center;
}
</style>