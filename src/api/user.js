// src/api/user.js
import request from '@/utils/request' // 导入我们封装的 Axios 实例

// 用户登录接口
export function login(data) {
  return request({
    url: '/auth/login', // 实际的 API 端点路径
    method: 'post',
    data: data // 请求体数据
  })
}

// 获取用户信息接口
export function getUserInfo(params) { // 如果需要 URL 参数则使用 params
  return request({
    url: '/user/info',
    method: 'get',
    params: params // 会以 ?key=value 形式附加到 URL
  })
}

// 其他用户相关的 API...