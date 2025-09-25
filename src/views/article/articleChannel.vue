<script setup>
import { ref } from 'vue'
import { artDelChannelService, artGetChannelsService } from '@/api/article'
import { Edit, Delete } from "@element-plus/icons-vue"
import channelEdit from "./components/channelEdit.vue"
import { ElMessageBox } from 'element-plus'

const channelList = ref([])               //  文章数组
let loading = ref(false)                  //  是否加载
const dialog = ref()                      //  表单获取

const getChannelList = async () => {      //  获取文章数组
  loading.value = true
  const res = await artGetChannelsService()
  channelList.value = res.data.data
  console.log(channelList.value)
  loading.value = false
}
getChannelList()

//  添加分组
const onAddChannel = () => {
  dialog.value.open({})
}
//  编辑分组
const onEditChannel = (row, $index) => {
  console.log(row, $index)
  dialog.value.open(row)
}
//  删除分组
const onDelChannel = async (row) => {
  await ElMessageBox.confirm('你确定要删除该分类吗', '温馨提示', {
    type: 'warning',
    confirmButtonText: '确认',
    cancelButtonText: '取消'
  })
  await artDelChannelService(row.id)
  getChannelList()
  ElMessage.success('删除成功')
}
//  编辑/添加成功重新拉取数据
const onSuccess = () => {
  getChannelList()
}
</script>

<template>
  <page-container title="文章分类">
    <template #extra>
      <el-button @click="onAddChannel">添加分类</el-button>
    </template>

    <el-table v-loading="loading" :data="channelList" style="width: 100%;">
      <el-table-column type="index" label="序号" width="100"></el-table-column>
      <el-table-column prop="cate_name" label="分类名称"></el-table-column>
      <el-table-column prop="cate_alias" label="分类别名"></el-table-column>
      <el-table-column label="操作" width="100">
        <!-- row 就是channelList的一项 $index就是下标 -->
        <template #default="{ row, $index }">
          <el-button type="primary" circle plain :icon="Edit" @click="onEditChannel(row, $index)"></el-button>
          <el-button type="danger" circle plain :icon="Delete" @click="onDelChannel(row, $index)"></el-button>
        </template>
      </el-table-column>

      <template #empty>
        <el-empty description="无数据"></el-empty>
      </template>
    </el-table>

    <channel-edit ref="dialog" @success="onSuccess"></channel-edit>
  </page-container>

</template>
