import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // 路径解析相关配置
  resolve: {
    // alias：路径别名映射
    // 这里把 '@' 映射到 src 目录，代码里写 '@/components/xxx' 就会解析成 'src/components/xxx'
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
