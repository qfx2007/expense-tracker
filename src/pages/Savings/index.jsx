import { NavBar } from 'antd-mobile'
import { EyeOutline, ClockCircleOutline } from 'antd-mobile-icons'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useEffect, useState } from 'react'
import './index.scss'

const formatMoney = (amount) => amount.toLocaleString('zh-CN', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
})

const Savings = () => {
  const navigate = useNavigate()
  const [savingsOverview, setSavingsOverview] = useState({
    total: 0,
    addedThisMonth: 0,
    expiringThisMonth: 0
  })
  const [savingsRecords, setSavingsRecords] = useState([])

  useEffect(() => {
    // 静态页面先从 json-server 读取存款数据，后续再替换成本地数据源
    const loadSavings = async () => {
      const [summaryRes, recordsRes] = await Promise.all([
        axios.get('http://localhost:8888/savingsSummary'),
        axios.get('http://localhost:8888/deposits')
      ])
      setSavingsOverview(summaryRes.data)
      setSavingsRecords(recordsRes.data)
    }

    loadSavings().catch(() => {
      setSavingsRecords([])
    })
  }, [])

  return (
    <main className="savingsPage">
      <NavBar className="nav" onBack={() => navigate(-1)}>
        存款
      </NavBar>

      <div className="savingsContent">
        <section className="savingsOverview" aria-label="存款概览">
          <div className="overviewTop">
            <div className="overviewLabel">
              <span>存款总额</span>
              <EyeOutline />
            </div>
            <div className="maturityNotice">
              <ClockCircleOutline />
              <span>本月即将到期 {savingsOverview.expiringThisMonth} 笔</span>
            </div>
          </div>
          <div className="overviewAmount">••••••••••••</div>
          <div className="overviewBottom">
            <div className="overviewAdded">
              本月新增 ¥ {formatMoney(savingsOverview.addedThisMonth)}
            </div>
          </div>
          <button className="transferButton" type="button">转入</button>
        </section>

        <section className="savingsListSection">
          <h1 className="savingsSectionTitle">存款记录</h1>
          <div className="savingsRecordList">
            {savingsRecords.map(record => (
              <article className="savingsRecord" key={record.id}>
                <div className={`bankMark ${record.theme}`} aria-hidden="true">
                  <span>{record.mark}</span>
                </div>
                <div className="recordContent">
                  <div className="recordMain">
                    <h2 className="bankName">{record.bankName}</h2>
                    <span className="recordAmount">¥ {formatMoney(record.amount)}</span>
                  </div>
                  <div className="recordSubline">
                    <span>存入 {record.depositDate}</span>
                    <i aria-hidden="true" />
                    <span>到期 {record.maturityDate}</span>
                    <span className="recordStatus">{record.status}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

export default Savings
