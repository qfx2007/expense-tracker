import { Outlet } from 'react-router-dom'

const Layout = () => {
    return (
        <div>
            <div>我是layout页面</div>
            <Outlet />
        </div>
    )
}

export default Layout