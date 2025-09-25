<script setup>
import { ref, defineExpose, defineEmits } from "vue"
import { artEditChannelService, artAddChannelService } from '@/api/article'
let dialogVisible = ref(false)
const formModel = ref({
  cate_name: '',
  cate_alias: '',
})
const formRef = ref()

const rules = {
  cate_name: [
    { required: true, message: '请输入分类名称', trigger: 'blur' },
    { pattern: /^\S{1,10}$/, message: '分类名称必须是1-10位的非空字符', trigger: 'blur' }

  ],
  cate_alias: [
    { required: true, message: '请输入分类别名', trigger: 'blur' },
    { pattern: /^\S{1,10}$/, message: '分类别名必须是1-10位的非空字符', trigger: 'blur' }
  ],
}
const emit = defineEmits(['success'])
const onsubmit = async () => {
  await formRef.value.validate()
  const isEdit = formModel.value.id;
  if (isEdit) {
    await artEditChannelService(formModel.value)
    ElMessage.success('编辑成功')
  } else {
    await artAddChannelService(formModel.value)
    ElMessage.success('添加成功')
  }
  dialogVisible.value = false
  emit('success',isEdit)
}
//  组件暴露一个方法:open 基于open传来的参数区分添加还是编辑
//  open({}) 表单无需渲染 说明是添加还是
//  open({row,cata_naem}) 说明是编辑
const open = (row) => {
  console.log(row)
  dialogVisible.value = true
  formModel.value = { ...row }  //  添加
}
//  向外暴露方法
defineExpose({
  open
})
</script>
<template>
  <el-dialog v-model="dialogVisible" :title="formModel.id ? '编辑分类' : '添加分类'" width="30%">
    <el-form ref="formRef" :model="formModel" :rules="rules" label-width="100px" style="padding-right: 30px;">
      <el-form-item label="分类名称" prop="cate_name">
        <el-input v-model="formModel.cate_name" placeholder="请输入分类名称"></el-input>
      </el-form-item>
      <el-form-item label="分类别名" prop="cate_alias">
        <el-input v-model="formModel.cate_alias" placeholder="请输入分类别名"></el-input>
      </el-form-item>

    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="onsubmit">
          确认
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>