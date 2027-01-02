import { NavBar, DatePicker } from 'antd-mobile'
import { useState } from 'react'
import classNames from 'classnames'
import dayjs from 'dayjs'
import { useSelector } from 'react-redux'
import { useEffect, useMemo } from 'react'
import './index.scss'
import _ from 'lodash'
import DailyBill from '@/components/BillList/index.jsx'

const Month = () => {
  // 控制弹框的打开和关闭
  const [dateVisible, setDateVisible] = useState(false)
  // 控制时间显示
  const [currentDate, setCurrentDate] = useState(() => {
    return dayjs(new Date()).format('YYYY-MM')
  })

  // 按月做数据的分组
  const billList = useSelector(state => state.bill.billList)
  const monthGroup = useMemo(() => {
    // return出去计算之后的值
    return _.groupBy(billList, (item) => dayjs(item.date).format('YYYY-MM'))
    // _.groupBy(集合, 分组函数)
    // - 参数1：要分组的数组/集合
    // - 参数2：分组函数，接收每个元素，返回一个“分组键”（字符串/数字等）
    // - 返回值：普通对象，key 是分组键，value 是对应元素组成的数组
  }, [billList])
  // console.log(monthGroup)

  const [currentMonthList, setMonthList] = useState([])

  // 初始化的时候把当前月的统计数据显示出来
  useEffect(() => {
    setMonthList(monthGroup[currentDate] || [])
  }, [monthGroup, currentDate])

  const monthResult = useMemo(() => {
    // 一次遍历：同时累计支出和收入，最后算结余
    const { pay, income } = (currentMonthList || []).reduce(
      (acc, item) => {
        // 按类型累加金额
        if (item.type === 'pay') {
          acc.pay += Math.abs(item.money)
        } else if (item.type === 'income') {
          acc.income += Math.abs(item.money)
        }
        return acc
      },
      { pay: 0, income: 0 } // 初始累计值
    )

    // 结余 = 收入 - 支出（财务上的净结余）
    return {
      pay,
      income,
      total: income - pay
    }
  }, [currentMonthList]) // currentMonthList 变化时自动重新计算，否则用缓存

  
  // 确认回调
  const onConfirm = (date) => {
    setDateVisible(false)
    // 其他逻辑
    // console.log(date);
    const formatDate = dayjs(date).format('YYYY-MM')
    // console.log(formatDate)
    setMonthList(monthGroup[formatDate] || [])   //避免选中的月份没有账单
    setCurrentDate(formatDate)
  }

  return (
    <div className="monthlyBill">
      <NavBar className="nav" backArrow={false}>
        月度收支
      </NavBar>
      <div className="content">
        <div className="header">
          {/* 时间切换区域 */}
          <div className="date" onClick={() => setDateVisible(true)}>
            <span className="text">
              { currentDate } 账单
            </span>
            {/* 思路：根据当前弹框打开的状态控制expand类名是否存在 */}
            <span className={classNames('arrow', dateVisible && 'expand')}></span>

          </div>
          {/* 统计区域 */}
          <div className='twoLineOverview'>
            <div className="item">
              <span className="money">{monthResult.pay.toFixed(2)}</span>
              <span className="type">支出</span>
            </div>
            <div className="item">
              <span className="money">{monthResult.income.toFixed(2)}</span>
              <span className="type">收入</span>
            </div>
            <div className="item">
              <span className="money">{monthResult.total.toFixed(2)}</span>
              <span className="type">结余</span>
            </div>
          </div>
          {/* 时间选择器 */}
          <DatePicker
            className="kaDate"
            title="记账日期"
            precision="month"
            visible={dateVisible}
            onConfirm={onConfirm}
            onClose={() => setDateVisible(false)}
            max={new Date()}
          />
        </div>

        {/* 单日列表统计 */}
        <div className="billList">
          {Object.entries(
            _.groupBy(currentMonthList, (item) => dayjs(item.date).format('MM-DD'))
          ).map(([date, list]) => (
            <DailyBill key={date} date={date} billList={list} />
          ))}
        </div>

      </div>
    </div >
  )
}

export default Month