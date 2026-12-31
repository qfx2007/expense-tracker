// 入口文件：把 React 应用渲染进 index.html 的 #root

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import { Provider } from 'react-redux'
import router from '@/router/index.jsx'
import store from '@/store/index.js'

// 导入定制主题文件
import './theme.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)
