import { NavBar, DatePicker } from 'antd-mobile'
import { useEffect, useMemo, useState } from 'react'
import classNames from 'classnames'
import dayjs from 'dayjs'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import _ from 'lodash'
import './index.scss'
import DailyBill from '@/components/BillList/index.jsx'
import { summarizeBills } from '@/utils/bill'

const Year = () => {
  const navigate = useNavigate()

  // 控制弹框的打开和关闭
  const [dateVisible, setDateVisible] = useState(false)
  // 控制时间显示
  const [currentDate, setCurrentDate] = useState(() => {
    return dayjs(new Date()).format('YYYY')
  })

  // 按年做数据的分组
  const billList = useSelector(state => state.bill.billList)
  const yearGroup = useMemo(() => {
    return _.groupBy(billList, (item) => dayjs(item.date).format('YYYY'))
  }, [billList])

  const [currentYearList, setYearList] = useState([])

  // 初始化的时候把当前年的统计数据显示出来
  useEffect(() => {
    setYearList(yearGroup[currentDate] || [])
  }, [yearGroup, currentDate])

  const yearResult = useMemo(() => {
    return summarizeBills(currentYearList)
  }, [currentYearList])

  // 确认回调
  const onConfirm = (date) => {
    setDateVisible(false)
    const formatDate = dayjs(date).format('YYYY')
    setYearList(yearGroup[formatDate] || []) // 避免选中的年份没有账单
    setCurrentDate(formatDate)
  }

  return (
    <div className="yearlyBill">
      <NavBar className="nav" onBack={() => navigate(-1)}>
        年度收支
      </NavBar>
      <div className="content">
        <div className="header">
          {/* 时间切换区域 */}
          <div className="date" onClick={() => setDateVisible(true)}>
            <span className="text">
              {currentDate} 账单
            </span>
            {/* 根据当前弹框打开的状态控制 expand 类名是否存在 */}
            <span className={classNames('arrow', dateVisible && 'expand')}></span>
          </div>
          {/* 统计区域 */}
          <div className="twoLineOverview">
            <div className="item">
              <span className="money">{yearResult.pay.toFixed(2)}</span>
              <span className="type">支出</span>
            </div>
            <div className="item">
              <span className="money">{yearResult.income.toFixed(2)}</span>
              <span className="type">收入</span>
            </div>
            <div className="item">
              <span className="money">{yearResult.total.toFixed(2)}</span>
              <span className="type">结余</span>
            </div>
          </div>
          {/* 时间选择器 */}
          <DatePicker
            className="kaDate"
            title="记账日期"
            precision="year"
            visible={dateVisible}
            onConfirm={onConfirm}
            onClose={() => setDateVisible(false)}
            max={new Date()}
          />
        </div>

        {/* 单月列表统计 */}
        <div className="billList">
          {Object.entries(
            _.groupBy(currentYearList, (item) => dayjs(item.date).format('MM'))
          ).map(([month, list]) => (
            <DailyBill key={month} date={month} billList={list} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Year
