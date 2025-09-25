<script setup>
import { ref, defineExpose, defineEmits } from "vue"
import channelSelect from "./channelSelect.vue"
import { Plus } from "@element-plus/icons-vue"
import { QuillEditor } from "@vueup/vue-quill"
import '@vueup/vue-quill/dist/vue-quill.snow.css'
import { artPublishService, artGeTDetailService, artEditService } from "@/api/article"
import { baseURL } from "@/utils/request"
import axios from 'axios'

let visDrawer = ref(false)      //  控制抽屉是否隐藏还是显示
const defaultForm = {           //  默认数据
  title: '',                    //  标题
  cate_id: '',                  //  分类id
  cover_img: '',                 //  封面图片 file对象
  content: '',                  //  内容
  state: ''                     //  状态
}
let formModel = ref({ ...defaultForm })   //  基于默认的数据重置 form 的数据
let imageUrl = ref('')                    //  图片信息
const emit = defineEmits(['success'])     //  添加成功
const editorRef = ref()

const onPublish = async (state) => {
  //  无论是草稿和发布都要存入formmodel
  formModel.value.state = state
  //  将对象转化成formdata对象上面是js的普通对象
  const formDatas = new FormData()
  for (let key in formModel.value) {
    formDatas.append(key, formModel.value[key])
  }
  //  发请求
  if (formModel.value.id) {
    //  编辑操作
    await artEditService(formDatas)
    console.log('编辑操作')
    emit('success', 'edit')
  } else {
    //  添加操作
    await artPublishService(formDatas)
    ElMessage.success('添加成功')
    visDrawer.value = false
    //  通知老爹
    emit('success', 'add')
  }
}
// 安全清空编辑器
const clearEditor = () => {
  const editor = editorRef.value?.getEditor() // 获取 Quill 实例
  if (editor) {
    editor.setContents([]) // 正确格式应为 Delta 对象
    editor.root.blur() // 清除焦点
  }
}

const onSelectFile = (uploadFile) => {
  imageUrl.value = URL.createObjectURL(uploadFile.raw)
  formModel.value.cover_img = uploadFile.raw  // 将文件对象赋值给 cover_img
}
//  组件暴露一个方法:open 基于open传来的参数区分添加还是编辑
//  open({}) 表单无需渲染 说明是添加还是
//  open({ row,cata_naem,id }) 说明是编辑
const open = async (row) => {
  visDrawer.value = true;  //显示抽屉
  formModel = { ...row }
  if (row.id) {
    //  基于id发请求
    const res = await artGeTDetailService(row.id)
    
    formModel.value = { ...res.data.data }
    console.log(formModel.value)
    console.log(res.data.data)

    //  图片单独回显
    imageUrl.value = baseURL + formModel.value.cover_img
    //  将网络图片地址转成file对象存储起来
    const file = imageUrlToFileObject(imageUrl.value, formModel.value.cover_img)
    formModel.value.cover_img = file
  } else {
    formModel = ref({ ...defaultForm })    //  基于默认的数据重置 form 的数据
    //  重置
    imageUrl.value = ''
    clearEditor() // 改用安全方法
  }
}

// 将网络图片地址转换为File对象
async function imageUrlToFileObject(url, fileName) {
  try {
    // 第一步：使用axios获取网络图片数据
    const response = await axios.get(url, { responseType: 'arraybuffer' });
    const imageData = response.data;
    // 第二步：将图片数据转换为Blob对象
    const blob = new Blob([imageData], { type: response.headers['content-type'] });
    // 第三步：创建一个新的File对象
    const file = new File([blob], fileName, { type: blob.type });
    return file;
  } catch (error) {
    console.error('将图片转换为File对象时发生错误:', error);
    throw error;
  }
}

defineExpose({
  open
})
</script>

<template>
  <el-drawer v-model="visDrawer" :title="formModel.id ? '编辑文章' : '添加文章'" direction="rtl" size="50%">
    <!-- 发表文章表单 -->
    <el-form :model="formModel" ref="formRef" label-width="100px">
      <el-form-item label="文章标题" prop="title">
        <el-input v-model="formModel.title" placeholder="请输入标题"></el-input>
      </el-form-item>
      <el-form-item label="文章分类" prop="cate_id">
        <channel-select v-model="formModel.cate_id" width="100%"></channel-select>
      </el-form-item>
      <el-form-item label="文章封面" prop="cover_img">
        <!-- 此处需要关闭element-plus 的自动上传,并且不需要配置action的参数  
          只需要本地预览图片即可 无需在提交前上传图片
        -->
        <el-upload class="avatar-uploader" :show-file-list="false" :auto-upload="false" :on-change="onSelectFile">
          <img v-if="imageUrl" :src="imageUrl" class="avatar" />
          <el-icon v-else class="avatar-uploader-icon">
            <Plus />
          </el-icon>
        </el-upload>
      </el-form-item>
      <el-form-item label="文章内容" prop="content">
        <div class="editor">
          <quill-editor ref="editorRef" theme="snow" v-model:content="formModel.content"></quill-editor>
        </div>
      </el-form-item>
      <el-form-item>
        <el-button @click="onPublish('已发布')" type="primary">发布</el-button>
        <el-button @click="onPublish('草稿')" type="info">草稿</el-button>
      </el-form-item>
    </el-form>
  </el-drawer>
</template>

<style lang="scss" scoped>
.avatar-uploader {
  :deep() {
    .avatar {
      width: 178px;
      height: 178px;
      display: block;
    }

    .el-upload {
      border: 1px dashed var(--el-border-color);
      border-radius: 6px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: var(--el-transition-duration-fast);
    }

    .el-upload:hover {
      border-color: var(--el-color-primary);
    }

    .el-icon.avatar-uploader-icon {
      font-size: 28px;
      color: #8c939d;
      width: 178px;
      height: 178px;
      text-align: center;
    }
  }
}

.editor {
  width: 100%;

  :deep(.ql-editor) {
    min-height: 200px;
  }
}
</style>