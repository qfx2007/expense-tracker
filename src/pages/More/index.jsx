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

  // 菜单按组划分：每个子数组为一组，组与组之间自动留出间距
  const menuGroups = [
    [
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
      }
    ],
    [
      {
        key: 'settings',
        title: '设置',
        desc: '个性化你的记账小助手',
        icon: <SetOutline />,
        theme: 'blue',
        onClick: () => Toast.show({ content: '设置功能开发中，敬请期待' })
      }
    ]
  ]

  return (
    <div className="morePage">
      <NavBar className="nav" backArrow={false}>
        更多
      </NavBar>
      {menuGroups.map((group, groupIndex) => (
        <div key={groupIndex} className="menuGroup">
          {group.map(item => (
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
      ))}
      <div className="moreFooter">账本之外，还有更多实用的小功能</div>
    </div>
  )
}

export default More
