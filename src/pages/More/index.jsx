import { NavBar, Toast } from 'antd-mobile'
import { useNavigate } from 'react-router-dom'
import {
  PieOutline,
  CollectMoneyOutline,
  SetOutline,
  RightOutline
} from 'antd-mobile-icons'
import './index.scss'

const More = () => {
  const navigate = useNavigate()

  const menus = [
    {
      key: 'year',
      title: '年度账单',
      desc: '回顾一整年的收支与结余',
      icon: <PieOutline />,
      theme: 'green',
      onClick: () => navigate('/year')
    },
    {
      key: 'savings',
      title: '存款',
      desc: '积少成多，慢慢攒出自己的小金库',
      icon: <CollectMoneyOutline />,
      theme: 'orange',
      onClick: () => Toast.show({ content: '存款功能开发中，敬请期待' })
    },
    {
      key: 'settings',
      title: '设置',
      desc: '个性化你的记账小助手',
      icon: <SetOutline />,
      theme: 'blue',
      onClick: () => Toast.show({ content: '设置功能开发中，敬请期待' })
    }
  ]

  return (
    <div className="morePage">
      <NavBar className="nav" backArrow={false}>
        更多
      </NavBar>
      <div className="menuGroup">
        {menus.slice(0, 2).map(item => (
          <div key={item.key} className="menuItem" onClick={item.onClick}>
            <div className={`menuIcon ${item.theme}`}>{item.icon}</div>
            <div className="menuText">
              <div className="menuTitle">{item.title}</div>
              <div className="menuDesc">{item.desc}</div>
            </div>
            <RightOutline className="menuArrow" />
          </div>
        ))}
      </div>
      <div className="menuGroup">
        {menus.slice(2).map(item => (
          <div key={item.key} className="menuItem" onClick={item.onClick}>
            <div className={`menuIcon ${item.theme}`}>{item.icon}</div>
            <div className="menuText">
              <div className="menuTitle">{item.title}</div>
              <div className="menuDesc">{item.desc}</div>
            </div>
            <RightOutline className="menuArrow" />
          </div>
        ))}
      </div>
      <div className="moreFooter">账本之外，还有更多实用的小功能</div>
    </div>
  )
}

export default More
