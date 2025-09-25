<script setup>
import { ref } from "vue"
import { Delete, Edit } from "@element-plus/icons-vue"
import channelSelect from './components/channelSelect.vue'
import { artDelService, artGetListService } from "@/api/article"
import { formatTime } from "@/utils/format"
import articleEdit from "./components/articleEdit.vue"

const articleList = ref([])     //  文章列表
const total = ref(0)            //  文章总数
let loading = ref(false)        //  是否加载
const cateId = ref(58623)       //  默认传递分类值
const articleEditRef = ref()    //  添加文章表单数据

//  定义请求参数对象 params参数对象
const params = ref({
  pagenum: 1,   //  当前页 默认第一页
  pagesize: 5,  //  每页多少条
  cate_id: '', // id
  state: ''  //  状态
})

//  获取文章数据
const getArticleList = async () => {
  loading = true
  const res = await artGetListService(params.value)
  articleList.value = res.data.data
  total.value = res.data.total
  loading = false
}
getArticleList()
//  添加逻辑
const onAddArticle = () => {
  articleEditRef.value.open({})
  getArticleList()
}
//  编辑逻辑
const onEditArticle = (row) => {
  articleEditRef.value.open(row)
}
//  删除逻辑
const onDeleteArticle = async (row) => {
  await artDelService(row.id)
  getArticleList()
}
//  搜索逻辑
const onSearch = () => {
  loading = true
  params.value.pagenum = 1;
  getArticleList()
  loading = false
}
//  重置逻辑
const onResset = () => {      //  重置页面
  params.value.pagenum = 1;
  params.value.cate_id = ''
  params.value.state = ''
  getArticleList()
}
//  判断:添加?删除
const onSuccess = (type) => {
  if (type === 'add') {
    //  如果是添加,强制渲染最后一页
    const lastpage = Math.ceil((total.value + 1) / params.value.pagesize)
    //  更新成最大页码数然后渲染
    params.value.pagenum = lastpage
  }
  getArticleList()
}
//  处理条数
const handleCurrentChange = (currentPage) => {
  // 更新当前页
  params.value.pagenum = currentPage
  //  基于最新的当前页 
  getArticleList()
}
//  处理页
const handleSizeChange = (pageSize) => {
  params.value.pagenum = 1
  params.value.pagesize = pageSize
  //  基于最新的当前页 和每页的条数渲染
  getArticleList()
}

//  处理
</script>

<template>
  <page-container title="文章管理">
    <!-- 标头 -->
    <template #extra>
      <el-button type="primary" @click="onAddArticle" @success="onSuccess">添加文章</el-button>
    </template>

    <!-- 表单区域 -->
    <el-form inline>
      <el-form-item label="文章分类">
        <!-- Vue3 v-model = :modelValue 和 @update:modelValue 的 统一-->
        <channel-select style="width: 160px"v-model="params.cate_id"></channel-select>
      </el-form-item>
      <el-form-item label="发布状态">
        <!-- 这里后台标记发布装,就是通过中文标记状态的 已发布/草稿 -->
        <el-select style="width: 160px" v-mdoel="params.state">
          <el-option label="已发布" value="已发布"></el-option>
          <el-option label="草稿" value="草稿"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="">
        <el-button type="primary" @click="onSearch">搜索</el-button>
        <el-button type="warning" @click="onResset">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- 表格区域 -->
    <el-table v-loading="loading" :data="articleList">
      <el-table-column label="文章标题" prop="title">
        <template #default="{ row }">
          <el-link type="primary" :underline="false">{{ row.title }}</el-link>
        </template>
      </el-table-column>
      <el-table-column label="分类" prop="cate_name"></el-table-column>
      <el-table-column label="发布时间" prop="pub_date">
        <template #default="{ row }">
          {{ formatTime(row.pub_date) }}
        </template>
      </el-table-column>
      <el-table-column label="状态" prop="state"></el-table-column>
      <!-- 利用作用域插槽 row 可以获取当前行的数据 => v-for 遍历 item -->
      <el-table-column label="操作" prop="">
        <template #default="{ row }">
          <el-button circle plain type="primary" :icon="Edit" @click="onEditArticle(row)"></el-button>
          <el-button circle plain type="danger" :icon="Delete" @click="onDeleteArticle(row)"></el-button>
        </template>
      </el-table-column>

      <!-- 无数据 -->
      <template #empty>
        <el-empty description="数据为空"></el-empty>
      </template>
    </el-table>

    <!-- 分页区域 -->
    <el-pagination v-model:current-page="params.pagenum" v-model:page-size="params.pagesize" :page-sizes="[2, 3, 5, 7]"
      :background="true" layout="jumper,total, sizes, prev, pager, next" :total="total" @size-change="handleSizeChange"
      @current-change="handleCurrentChange" style="margin-top: 20px; justify-content: flex-end;" />

    <!-- 抽屉 -->
    <article-edit ref="articleEditRef"></article-edit>
  </page-container>
</template>

<style lang="scss" scoped></style>