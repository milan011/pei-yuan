import { resolve } from 'path'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import inject from '@rollup/plugin-inject'
import { createHtmlPlugin } from 'vite-plugin-html'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/official-website/',
  plugins: [
    vue(),
    server: {
      proxy: {
        // 代理所有以 /api 开头的请求
        '/api': {
          target: 'http://你的后端API地址', // 后端服务器地址
          changeOrigin: true, // 改变 Origin 头为目标 URL 的 origin
          rewrite: (path) => path.replace(/^\/api/, '') // 可选：重写路径，去掉 /api 前缀
        }
      }
    },
    inject({
      $: 'jquery', // 这里会自动载入 node_modules 中的 jquery
      jQuery: 'jquery',
      'windows.jQuery': 'jquery',
      BMap: 'BMap'
    }),
    createHtmlPlugin({
      /**
       * 需要注入 index.html ejs 模版的数据
       * https://blog.csdn.net/SilenceJude/article/details/128297371
       */
      inject: {
        data: {
          VITE_APP_VERSION: new Date().toLocaleString()
        }
      }
    })
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src')
    }
  }
})

