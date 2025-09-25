<script setup>
import { artGetChannelsService } from '@/api/article';
import { ref, defineEmits, defineModel } from 'vue'

const modelValue = defineModel('modelValue')
const width = defineModel('width')
const channelList = ref([])

const getChannelList = async () => {
  const res = await artGetChannelsService()
  channelList.value = res.data.data
}
getChannelList()
</script>

<template>
  <!-- label 展示给用户看的 value 提交给后台的id -->
  <el-select :style="{ width }" v-model="modelValue">
    <el-option v-for="channel in channelList" :key="channel.id" :label="channel.cate_name"
      :value="channel.id"></el-option>

  </el-select>
</template>