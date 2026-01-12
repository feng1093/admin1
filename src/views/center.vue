<script setup lang="ts">
      import { Session } from '@/utils/storage';
      import {ref,onMounted,reactive,toRefs, nextTick} from 'vue';
      import request from "@/utils/request";
       import {notify} from '@/utils/element';
       import { uploadImg } from '@/api/common/media';

      import base from "@/utils/base";

      
      const state=reactive({
                ruleForm: {},
                flag: '',
                                                                                                                                                                                                                                                                                                    yonghuyonghuxingbieOptions: [],
                                                                                })
   
      const { ruleForm,flag
                                                                                                                                                                                                                                                                                                   , yonghuyonghuxingbieOptions
                                                                                 } = {...toRefs(state)};
     
      const tableName=Session.get("tableName");
     
      nextTick(()=>{

      state.flag = tableName;
     request({
        url:`${tableName}/session`,
        method:'GET'
      }).then((data) => { 
            state.ruleForm = data.data;
    });
   

      })





                                                                                                                                                                                                                                                                                                                      state.yonghuyonghuxingbieOptions = "男,女".split(',')
                      
                                                                            async function handleUploadImg(options: any){
                          // console.log('handleUploadImg', options);
                          try {
                              // loadding.value = true;
                              const form = new FormData();
                              form.append('file', options.file);
                              form.append('data', JSON.stringify({sourceType: 'goods_img'}));
                              // 开始上传
                              const data = await uploadImg(form);

                              // 上传成功  , 将上传成功的图片地址赋值回显出来
                              const name=base.get().url;
                              ruleForm.value.touxiang = name+'upload/'+ data.file;
                          } catch(e) {

                          } finally {
                              // loadding.value = false;
                          }
                      }

                                          

    function onUpdateHandler(){


                                                                                                                if ((!state.ruleForm.zhanghao) && 'yonghu' == state.flag) {

                        notify('账号不能为空',{type:'error'})
                        return
                    }
                                                                if ((!state.ruleForm.mima) && 'yonghu' == state.flag) {

                        notify('密码不能为空',{type:'error'})
                        return
                    }
                                                                if ((!state.ruleForm.shoujihao) && 'yonghu' == state.flag) {

                        notify('手机号不能为空',{type:'error'})
                        return
                    }
                                                                if ((!state.ruleForm.nianling) && 'yonghu' == state.flag) {

                        notify('年龄不能为空',{type:'error'})
                        return
                    }
                                                                if ((!state.ruleForm.shenfenzheng) && 'yonghu' == state.flag) {

                        notify('身份证不能为空',{type:'error'})
                        return
                    }
                                                                                            
           request({
             url:`${tableName}/update`,
             method:'post',
             data:state.ruleForm
           }).then((data)=>{
            notify('修改信息成功',{type:'success'})
           })



    }




</script>
<template>
    <div>
        <el-form
                class="detail-form-content"
                ref="RefForm"
                :model="ruleForm"
                label-width="80px"
        >
            <el-row>

                                                                                                                                                                            <el-col :span="12">
                        <el-form-item v-if="flag=='yonghu'" label="账号" prop="zhanghao">
                                                            <el-input v-model="ruleForm.zhanghao" placeholder="账号" clearable></el-input>
                                </el-form-item>
                                </el-col>
                                                                                                                        <el-col :span="12">
                        <el-form-item v-if="flag=='yonghu'" label="密码" prop="mima">
                                                            <el-input v-model="ruleForm.mima" placeholder="密码" clearable></el-input>
                                </el-form-item>
                                </el-col>
                                                                                                                        <el-col :span="12">
                        <el-form-item v-if="flag=='yonghu'" label="手机号" prop="shoujihao">
                                                            <el-input v-model="ruleForm.shoujihao" placeholder="手机号" clearable></el-input>
                                </el-form-item>
                                </el-col>
                                                                                                                        <el-col :span="12">
                        <el-form-item v-if="flag=='yonghu'" label="年龄" prop="nianling">
                                                            <el-input v-model="ruleForm.nianling" placeholder="年龄" clearable></el-input>
                                </el-form-item>
                                </el-col>
                                                                                                                        <el-col :span="12">
                        <el-form-item v-if="flag=='yonghu'" label="身份证" prop="shenfenzheng">
                                                            <el-input v-model="ruleForm.shenfenzheng" placeholder="身份证" clearable></el-input>
                                </el-form-item>
                                </el-col>
                                                                                                                        <el-col :span="12">
                        <el-form-item v-if="flag=='yonghu'" label="用户性别" prop="yonghuxingbie">
                                                            <el-select v-model="ruleForm.yonghuxingbie" placeholder="请选择用户性别">
                                    <el-option
                                            v-for="(item,index) in yonghuyonghuxingbieOptions"
                                            v-bind:key="index"
                                            :label="item"
                                            :value="item">
                                    </el-option>
                                </el-select>
                            </el-form-item>
                            </el-col>
                                                                                                                        <el-col :span="12">
                        <el-form-item v-if="flag=='yonghu'" label="头像" prop="touxiang">
                                                            <el-upload
                                        class="avatar-uploader"
                                        accept="image/png,image/jpg,image/jpeg"
                                        action="#"
                                        :show-file-list="false"
                                        :http-request="handleUploadImg"
                                >
                                    <img style="width: 100px;height: 100px;" v-if="ruleForm.touxiang" :src="ruleForm.touxiang" class="avatar" />
                                    <el-icon v-else class="avatar-uploader-icon"><ele-Plus /></el-icon>

                                </el-upload>
                                </el-form-item>
                                </el-col>
                                                                                                        <el-form-item v-if="flag=='users'" label="用户名" prop="username">
                    <el-input v-model="ruleForm.username"
                              placeholder="用户名"></el-input>
                </el-form-item>
                <el-col :span="24">
                    <el-form-item>
                        <el-button type="primary" @click="onUpdateHandler">修 改</el-button>
                    </el-form-item>
                </el-col>
            </el-row>
        </el-form>
    </div>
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
</style>
