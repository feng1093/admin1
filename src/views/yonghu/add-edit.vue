<script setup lang="ts">
    import { defineAsyncComponent,reactive,ref,toRefs } from 'vue';
    import base from "@/utils/base";
    import { uploadImg } from '@/api/common/media';
    import request from "@/utils/request";
    import {notify} from '@/utils/element'
    import { Session } from '@/utils/storage';
    const Editor=defineAsyncComponent(()=>import('@/components/editor/index.vue'));


                                    
    const formRef=ref();
    const state=reactive({
        loadding:false,//加载框
        visible:false,//隐藏显示
        formData:{} as any,
      roisfalg:{
                                                                                              zhanghao: false,
                                                            mima: false,
                                                            shoujihao: false,
                                                            nianling: false,
                                                            shenfenzheng: false,
                                                            yonghuxingbie: false,
                                                            touxiang: false,
                              },
                                                                                                                                                                                    yonghuxingbieOptions: [],
                                                                                                                                                                                                                                            title:'新增',
        type:'add'
    })
    const initData={

    }
    const {
        loadding,
        visible,
        formData,
        title,
        type,
      roisfalg
                                                                                                                                                                                , yonghuxingbieOptions
                                        
                                                                                                                                                                                                } = {...toRefs(state)};


    function open(title:string,type:string,formData?:any){

        state.title=title;
        state.type=type;
        state.formData={...formData,...initData};
        state.visible=true;


      if (state.type == 'cross') {
        var obj = Session.get('crossObj');
        for (var o in obj) {
                                                                                                      if (o == 'zhanghao') {
                    state.formData.zhanghao = obj[o];
                    state.roisfalg.zhanghao = true;
                    continue;
                  }
                                                              if (o == 'mima') {
                    state.formData.mima = obj[o];
                    state.roisfalg.mima = true;
                    continue;
                  }
                                                              if (o == 'shoujihao') {
                    state.formData.shoujihao = obj[o];
                    state.roisfalg.shoujihao = true;
                    continue;
                  }
                                                              if (o == 'nianling') {
                    state.formData.nianling = obj[o];
                    state.roisfalg.nianling = true;
                    continue;
                  }
                                                              if (o == 'shenfenzheng') {
                    state.formData.shenfenzheng = obj[o];
                    state.roisfalg.shenfenzheng = true;
                    continue;
                  }
                                                              if (o == 'yonghuxingbie') {
                    state.formData.yonghuxingbie = obj[o];
                    state.roisfalg.yonghuxingbie = true;
                    continue;
                  }
                                                              if (o == 'touxiang') {
                    state.formData.touxiang = obj[o];
                    state.roisfalg.touxiang = true;
                    continue;
                  }
                                    }


      }
    }


    const emit = defineEmits(['refresh']);

    const close=()=>{
        state.visible=false;
    }

    function submitForm(){
        formRef.value?.validate((valid:boolean)=>{

            if(!valid) return;
            state.loadding=true;
          if (state.type == 'cross') {
            request({
              url:`yonghu/save`,
              method:'post',
              data:state.formData
            }).then(({data})=>{
              notify("操作成功",{type:'success'});
              state.loadding=false;
              close();
              emit("refresh");
            })
          }else{
            request({
              url:`yonghu/${!state.formData.id ? "save" : "update"}`,
              method:'post',
              data:state.formData
            }).then(({data})=>{
              notify("操作成功",{type:'success'});
              state.loadding=false;
              close();
              emit("refresh");
            })
          }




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
    <el-dialog :title="`${title}`" v-model="visible"
               center draggable :before-close="close" width="1000px"
               :close-on-click-modal="false" destroy-on-close>
        <div v-loading="loadding">
            <el-form ref="formRef" :model="formData"
                     label-width="85px" label-right="right"
                     label-suffix=":" status-icon
            >
                                                                                                            
                        <el-form-item label="账号" prop="zhanghao" :rules="{required: true, message: '账号为必填项！', trigger: 'blur'}">
                            <el-input v-model="formData.zhanghao" maxlength="30" clearable show-word-limit placeholder="请输入账号" :readonly="roisfalg.zhanghao"/>
                        </el-form-item>
                                                                                                                        

                                                        
                        <el-form-item label="密码" prop="mima" :rules="{required: true, message: '密码为必填项！', trigger: 'blur'}">
                            <el-input v-model="formData.mima" maxlength="30" clearable show-word-limit placeholder="请输入密码" :readonly="roisfalg.mima"/>
                        </el-form-item>
                                                                                                                        

                                                        
                        <el-form-item label="手机号" prop="shoujihao" :rules="{required: true, message: '手机号为必填项！', trigger: 'blur'}">
                            <el-input v-model="formData.shoujihao" maxlength="30" clearable show-word-limit placeholder="请输入手机号" :readonly="roisfalg.shoujihao"/>
                        </el-form-item>
                                                                                                                        

                                                        
                        <el-form-item label="年龄" prop="nianling" :rules="{required: true, message: '年龄为必填项！', trigger: 'blur'}">
                            <el-input v-model="formData.nianling" maxlength="30" clearable show-word-limit placeholder="请输入年龄" :readonly="roisfalg.nianling"/>
                        </el-form-item>
                                                                                                                        

                                                        
                        <el-form-item label="身份证" prop="shenfenzheng" :rules="{required: true, message: '身份证为必填项！', trigger: 'blur'}">
                            <el-input v-model="formData.shenfenzheng" maxlength="30" clearable show-word-limit placeholder="请输入身份证" :readonly="roisfalg.shenfenzheng"/>
                        </el-form-item>
                                                                                                                        

                                                                                <el-form-item label="用户性别" prop="yonghuxingbie" :rules="{required: true, message: '用户性别为必选项！', trigger: 'blur'}">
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

                                                                                <el-form-item label="头像" prop="touxiang" :rules="{required: true, message: '为必填项', trigger: 'blur'}">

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
                <el-button @click="close">取 消</el-button>
                <el-button @click="submitForm" type="primary">保 存</el-button>
            </el-row>
        </div>
    </el-dialog>










</template>

<style lang="scss" scoped>


                                    
    .avatar-uploader{
        border:1px solid #e4e6e9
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

    /* 修改el-form-item的label字体颜色 */
    :deep(.el-form-item__label) {
        color: #000 !important;
    }

    /* 调整上传组件的尺寸 */
    .avatar-uploader {
        :deep(.el-upload) {
            border: 1px dashed var(--el-border-color);
            border-radius: 6px;
            cursor: pointer;
            position: relative;
            overflow: hidden;
            width: 80px;
            height: 80px;
            transition: var(--el-transition-duration-fast);
        }

        :deep(.el-upload:hover) {
            border-color: var(--el-color-primary);
        }

        .avatar {
            width: 80px;
            height: 80px;
            display: block;
        }

        .avatar-uploader-icon {
            font-size: 20px;
            color: #8c939d;
            width: 80px;
            height: 80px;
            text-align: center;
        }
    }

    /* 调整富文本编辑器的高度 */
    .editor-container {
        width: 100%;

        :deep(.w-e-text-container) {
            height: 250px !important;
        }
    }

    /* 为输入框和文本域添加边框 */
    :deep(.el-input__wrapper),
    :deep(.el-textarea__inner) {
        border: 1px solid #dcdfe6;
        box-shadow: none !important;
    }

    /* 鼠标悬浮时的边框颜色 */
    :deep(.el-input__wrapper:hover),
    :deep(.el-textarea__inner:hover) {
        border-color: #c0c4cc;
    }

    /* 获得焦点时的边框颜色 */
    :deep(.el-input__wrapper.is-focus),
    :deep(.el-textarea.is-focus .el-textarea__inner) {
        border-color: var(--el-color-primary);
    }
</style>
