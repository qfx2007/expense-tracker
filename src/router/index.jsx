import Layout from '@/pages/Layout/index.jsx'
import Month from '@/pages/Month/index.jsx'
import New from '@/pages/New/index.jsx'
import Year from '@/pages/Year/index.jsx'
import More from '@/pages/More/index.jsx'
import Savings from '@/pages/Savings/index.jsx'
import { createBrowserRouter, Navigate } from 'react-router-dom'

const router = createBrowserRouter([
    {
        path:'/',
        element: <Layout />,
        children: [
            {
                index: true,     //榛樿璺宠浆鍒拌繖涓?
                element: <Navigate to="/month" replace />
            },
            {
                path: 'month',
                element: <Month />
            },
            {
                path: 'year',
                element: <Year />
            },
            {
                path: 'more',
                element: <More />
            },
            {
                path: 'savings',
                element: <Savings />
            }
        ]
    },
    {
    path: '/new',
    element: <New />
  }
])

export default router
