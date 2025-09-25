import request from "@/utils/request"
//  post 直接第二个参数写data
//  get 第二个参数配params

//  分类:获取文章分类
export const artGetChannelsService = () => request.get('/my/cate/list')

//  分类:添加文章分类
export const artAddChannelService = data => request.post('/my/cate/add', data)

//  分类:编辑文章分类
export const artEditChannelService = data => request.put('/my/cate/info', data)

//  分类:删除文章分类
export const artDelChannelService = id => request.delete('my/cate/del', { params: { id } })

//  文章:获取文章列表
export const artGetListService = params => request.get('/my/article/list', { params })

//  文章:添加文章
export const artPublishService = data => request.post('/my/article/add', data)

//  文章:获取文章详情
export const artGeTDetailService = id => request.get('/my/article/info', { params: { id } })

//  文章:编辑接口
export const artEditService = data => request.put('my/article/info', data)

//  文章:删除接口
export const artDelService = id => request.delete('my/article/info', { params: { id } })