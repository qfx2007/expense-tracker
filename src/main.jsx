// 入口文件：把 React 应用渲染进 index.html 的 #root

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { unstableSetRender } from 'antd-mobile'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import { Provider } from 'react-redux'
import router from '@/router/index.jsx'
import store from '@/store/index.js'

// 导入定制主题文件
import './theme.css'

// React 19 兼容处理：antd-mobile v5 的 Toast 等命令式组件改用 createRoot 渲染
unstableSetRender((node, container) => {
  container._reactRoot ||= createRoot(container)
  const root = container._reactRoot
  root.render(node)
  return async () => {
    await new Promise((resolve) => setTimeout(resolve, 0))
    root.unmount()
  }
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)
