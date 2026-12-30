import { Outlet } from 'react-router-dom'
import { Button } from 'antd-mobile'

const Layout = () => {
    return (
        <div>
            <div>我是layout页面</div>
            <Button>测试全局主题样式</Button>
            <Button color="primary">测试全局主题样式</Button>
            <Outlet />
        </div>
    )
}

export default Layout