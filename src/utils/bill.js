// 账单统计工具
// 数据约定：支出 money 为负数，收入 money 为正数
export const summarizeBills = (bills = []) => {
  // 一次遍历：同时累计支出和收入，最后算结余
  const { pay, income } = bills.reduce(
    (acc, item) => {
      // 按类型累加金额，展示时统一转为正数
      if (item.type === 'pay') {
        acc.pay += Math.abs(item.money)
      } else if (item.type === 'income') {
        acc.income += Math.abs(item.money)
      }
      return acc
    },
    { pay: 0, income: 0 } // 初始累计值
  )

  // 结余 = 收入 - 支出，等价于所有带符号金额直接相加
  return {
    pay,
    income,
    total: income - pay
  }
}
