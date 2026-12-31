import { Outlet } from 'react-router-dom'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { getBillList } from "@/store/modules/billStore"
import { Button } from 'antd-mobile'

const Layout = () => {
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(getBillList())
    }, [dispatch])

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