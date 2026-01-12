<script setup lang="ts">
  import { defineAsyncComponent,reactive,ref,toRefs,onMounted,computed } from 'vue';
  import { toRaw } from "@vue/reactivity";
  import { Key } from '@/stores/auth';
  import { Session } from '@/utils/storage';
  import request from "@/utils/request";
  import {notify,confirm} from '@/utils/element';
  import { isAuth } from '@/utils/utils';
  import {exportExcel} from '@/utils/exportExcel';
  import printJS from 'print-js'

  const AddEdit=defineAsyncComponent(()=>import('@/views/yonghu/add-edit.vue'));
        const state=reactive({
          query:{
                                                                                zhanghao:'',
                                                                                                                                            
    },
    page:{
      current:1,
      size:10,
      total:0
    },
          tableList:[],
    ids:[],
    isdel:true,
      
        })
  const { query,tableList,page,isdel
                          } = {...toRefs(state)};


      


  //进入执行
  getDateList();
  //获取列表
  function getDateList(){
    const params={
      page: state.page.current,
      limit: state.page.size,
                            }


                                                            if (state.query.zhanghao != '' && state.query.zhanghao != undefined) {
              params['zhanghao'] = '%' + state.query.zhanghao + '%'
            }
                                                                                                                    request({
      url:'yonghu/page',
      method:'get',
      params
    }).then(({data})=>{

      state.page.total=data.total;
      state.tableList=data.list;
            })
  }
  //查询
  function handleQuery(){
    getDateList();
  }

  function download(file) {
    window.open(`${file}`)
  }

  //删除

  function handleDelete(row:any){

    request({
      url:`yonghu/delete`,
      method:'post',
      data:[row.id]
    }).then(({data})=>{
      notify("删除成功",{type:'success'});
      getDateList();

    })
  }

  const multipleSelection = ref<[]>([]);

  function handleSelectionChange(val:any){
    multipleSelection.value=val;
    const list=toRaw(multipleSelection.value)
    list.forEach((item)=>{
      state.ids.push(item.id);
    })

    if(list.length==0){
      state.ids=[];
      state.isdel=true
    }else{
      state.isdel=false
    }

  }


  function listdel(){
    const ids=toRaw(state.ids)
    request({
      url:`yonghu/delete`,
      method:'post',
      data:ids
    }).then(({data})=>{
      notify("删除成功",{type:'success'});
      getDateList();

    })
  }


  const users=Session.get(Key.userInfoKey);

  const editRef=ref();


      


  function add(){
    editRef.value.open('新增','add');
  }
  function handleEdit(row:any){
    editRef.value.open('修改','up',row);
  }

      

      


      
      
</script>
<template>
    <div class="page-container">
    <el-card shadow="never" class="animated-card" style="height: 78vh;">
        <template #header>
            <div class="card_header">
                <b>用户列表</b>
            </div>
        </template>
        <div class="content-wrapper">
            <el-form inline :model="query" label-suffix=":" class="query-form">

                                                                                                            
                        <el-form-item label="账号"  prop="zhanghao">
                            <el-input v-model="query.zhanghao" maxlength="100" placeholder="请输入账号进行模糊查询" clearable/>
                        </el-form-item>
                                                                                                                                                                                                                                                                            <el-form-item>
                  <div class="button-group">
                    <el-button icon="ele-Search" @click="handleQuery()" type="primary">查询</el-button>
                    <el-button v-if="isAuth('yonghu','删除')" icon="ele-Delete" @click="listdel()" :disabled="isdel" type="danger">批量删除</el-button>
                    <el-button v-if="isAuth('yonghu','新增')" icon="ele-Plus" type="success" @click="add()">新增</el-button>
                                                                                                          </div>

                </el-form-item>
            </el-form>



            <el-table
                ref="tableListRef"
                :data="tableList"
                style="width: 100%"
                stripe
                border
                highlight-current-row
                class="custom-table"
                @selection-change="handleSelectionChange"
                row-key="id">
                <el-table-column type="selection" width="55" align="center" />



                                                                                                                                                                                                <el-table-column header-align="center"  align="center" prop="zhanghao" label="账号">

                                    <template #default="{row}">
                                        {{row.zhanghao}}
                                    </template>

                                </el-table-column>

                                                                                                                                                                                                <el-table-column header-align="center"  align="center" prop="mima" label="密码">

                                    <template #default="{row}">
                                        {{row.mima}}
                                    </template>

                                </el-table-column>

                                                                                                                                                                                                <el-table-column header-align="center"  align="center" prop="shoujihao" label="手机号">

                                    <template #default="{row}">
                                        {{row.shoujihao}}
                                    </template>

                                </el-table-column>

                                                                                                                                                                                                <el-table-column header-align="center"  align="center" prop="nianling" label="年龄">

                                    <template #default="{row}">
                                        {{row.nianling}}
                                    </template>

                                </el-table-column>

                                                                                                                                                                                                <el-table-column header-align="center"  align="center" prop="shenfenzheng" label="身份证">

                                    <template #default="{row}">
                                        {{row.shenfenzheng}}
                                    </template>

                                </el-table-column>

                                                                                                                                                                                                <el-table-column header-align="center"  align="center" prop="yonghuxingbie" label="用户性别">

                                    <template #default="{row}">
                                        {{row.yonghuxingbie}}
                                    </template>

                                </el-table-column>

                                                                                                                                    

                            <el-table-column header-align="center"  align="center" prop="touxiang" label="头像">

                                <template #default="{row}">
                                    <el-image
                                            v-if="row.touxiang"
                                            :src="row.touxiang"
                                            :preview-src-list="[row.touxiang]"
                                            style="width: 100px; height: 100px; border-radius: 8px;"
                                            fit="cover"
                                            lazy
                                    />
                                    <div v-else>无图片</div>
                                </template>

                            </el-table-column>
                                                                            <el-table-column fixed="right" align="center" label="操作" width="400">
                    <template #default="{row}">
                                                                        <el-button v-if="isAuth('yonghu','修改')" icon="ele-Edit" @click.stop="handleEdit(row)" type="warning" text bg>修改</el-button>
                        <el-popconfirm  v-if="isAuth('yonghu','删除')"  width="auto" @confirm="handleDelete(row)"  title="确定要永久删除这条记录吗？" confirm-button-text="确定" cancel-button-text="取消">
                            <template #reference>
                                <el-button icon="ele-Delete" type="danger" text bg>删除</el-button>
                            </template>
                        </el-popconfirm>





                    </template>
                </el-table-column>
            </el-table>

            <!-- 分页 -->
            <div class="pagination-container">
                <m-page :page="page" @pageChange="getDateList"/>
            </div>


            <AddEdit ref="editRef" @refresh="getDateList"/>
        </div>
    </el-card>
    </div>
    



</template>

<style scoped>
/* 新增或修改的样式 */
.page-container {
  padding: 20px;
  background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
  background-size: 400% 400%;
  animation: gradientBG 15s ease infinite;
  min-height: calc(100vh - 110px);
  display: flex;
  flex-direction: column;
}

.animated-card {
  flex: 1;
  display: flex;
  flex-direction: column;
  animation: card-enter 0.7s cubic-bezier(0.390, 0.575, 0.565, 1.000) both;
}

.content-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 20px;
}

.table-container {
  flex: 1;
  min-height: 0; /* 重要：允许flex子元素收缩 */
  margin-top: 20px;
}

:deep(.el-scrollbar) {
  height: 100%;
}

:deep(.el-scrollbar__wrap) {
  overflow-x: auto;
}

.custom-table {
  width: 100%;
  min-width: 100%;
}

.pagination-container {
  margin-top: 20px;
  flex-shrink: 0;
}

/* Glassmorphism 卡片样式 */
:deep(.el-card) {
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.2);
}

.card_header b {
  color: #ffffff;
  font-size: 20px;
  font-weight: 600;
  text-shadow: 0 2px 5px rgba(0, 0, 0, 0.3);
}

:deep(.el-card__header) {
  border-bottom: 1px solid rgba(255, 255, 255, 0.3);
}

/* 按钮样式 */
:deep(.el-button) {
  border: none;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

:deep(.el-button:hover) {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}

:deep(.el-button:active) {
  transform: translateY(0);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

:deep(.el-button--primary) {
  background: linear-gradient(135deg, #5369f8, #49a0f8);
  color: white;
}
:deep(.el-button--success) {
  background: linear-gradient(135deg, #48d698, #34c27a);
  color: white;
}
:deep(.el-button--danger) {
  background: linear-gradient(135deg, #f87462, #f55145);
  color: white;
}

/* 表格样式 */
.custom-table {
  margin-top: 20px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 16px rgba(0,0,0,0.1);
  border: none;
}

:deep(.el-table__header-wrapper th) {
  background: rgba(255, 255, 255, 0.3) !important;
  color: #333 !important;
  font-weight: 600;
  border-bottom: 1px solid rgba(255, 255, 255, 0.4) !important;
}

:deep(.el-table tr) {
  background-color: rgba(255, 255, 255, 0.5) !important;
  transition: all 0.3s ease;
}

:deep(.el-table__row:hover) {
  background: rgba(255, 255, 255, 0.8) !important;
  transform: scale(1.015);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  position: relative;
  z-index: 1;
}

:deep(.el-table td), :deep(.el-table th) {
  border-bottom: 1px solid rgba(0, 0, 0, 0.05) !important;
}

/* 去除表格边框线 */
:deep(.el-table--border::after),
:deep(.el-table--group::after),
:deep(.el-table::before) {
  display: none;
}

/* 表格内图片悬浮放大 */
:deep(.el-table .el-image) {
  transition: transform 0.3s ease;
}
:deep(.el-table .el-image:hover) {
  transform: scale(1.1);
  box-shadow: 0 0 15px rgba(0,0,0,0.2);
}

/* 表单输入框 */
:deep(.el-input__wrapper) {
  background: rgba(255, 255, 255, 0.4);
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.5);
  box-shadow: none;
  transition: all 0.3s ease;
}
:deep(.el-input__wrapper:hover) {
  border-color: rgba(255, 255, 255, 0.8);
}
:deep(.el-input__wrapper.is-focus) {
  border-color: #fff;
  box-shadow: 0 0 0 1px #fff;
}
:deep(.el-input__inner) {
  color: #333;
}
:deep(.el-form-item__label) {
  color: #fff;
  font-weight: 500;
  text-shadow: 0 1px 2px rgba(0,0,0,0.2);
}

/* 分页 */
.pagination-container {
  margin-top: 20px;
}
:deep(.el-pagination) {
  justify-content: center;
}
:deep(.el-pagination button), :deep(.el-pager li) {
  background: rgba(255, 255, 255, 0.4) !important;
  border-radius: 6px !important;
  color: #333 !important;
}
:deep(.el-pager li.is-active) {
  background: #fff !important;
  color: #49a0f8 !important;
  font-weight: bold;
}
:deep(.el-pager li:hover) {
  color: #49a0f8 !important;
}
</style>
