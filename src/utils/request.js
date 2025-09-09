// src/utils/request.js
import axios from 'axios'

// 创建一个独立的 Axios 实例，避免污染全局配置
const service = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API, // 从环境变量读取基础 API URL
  timeout: 10000, // 请求超时时间，单位毫秒
  // 其他全局配置，如 headers，可以根据需要添加
  // headers: { 'Content-Type': 'application/json;charset=UTF-8' }
})

// 请求拦截器
service.interceptors.request.use(
  (config) => {
    // 在发送请求之前做一些处理
    // 例如：如果需要 token，可以在这里统一设置
    const token = localStorage.getItem('token') // 或者从 Vuex/Pinia 中获取
    if (token) {
      config.headers.Authorization = `Bearer ${token}` // 示例：携带 token
    }
    return config
  },
  (error) => {
    // 对请求错误做些什么
    console.error('Request Error Interceptor:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  (response) => {
    // 对响应数据做点什么
    // 例如：根据后端统一的数据结构，在这里进行预处理
    // 假设后端返回数据格式为 { code: 200, data: ..., message: 'success' }
    const res = response.data
    if (res.code === 200) { // 根据你后端实际的成功码来判定
      return res // 或者 return res.data，如果你只想返回 data 部分
    } else {
      // 处理业务错误（例如 token 失效、权限不足等）
      console.error('Business Error:', res.message || 'Error')
      // 可以在这里提示用户，或者触发退出登录等操作
      return Promise.reject(new Error(res.message || 'Error'))
    }
  },
  (error) => {
    // 对响应错误做点什么（HTTP 状态码非 2xx）
    console.error('Response Error Interceptor:', error.response)
    let message = 'Network Error'
    if (error.response) {
      // 根据 HTTP 状态码进行错误处理
      switch (error.response.status) {
        case 400:
          message = 'Bad Request (400)'
          break
        case 401:
          message = 'Unauthorized (401)'
          // 通常可以在这里跳转到登录页
          // router.push('/login')
          break
        case 403:
          message = 'Forbidden (403)'
          break
        case 404:
          message = 'Not Found (404)'
          break
        case 500:
          message = 'Internal Server Error (500)'
          break
        default:
          message = `Unhandled Error (${error.response.status})`
      }
    }
    // 可以在这里使用 UI 库提示用户错误信息
    return Promise.reject(error)
  }
)

export default service