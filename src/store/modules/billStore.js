// 账单列表相关store
import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const billStore = createSlice({
  // 模块名称独一无二
  name: 'bill',
  // 初始数据
  initialState: {
    billList: []
  },
  // 修改数据的同步方法
  reducers:{
    // 同步修改方法
    setBillList(state, action){
        state.billList = action.payload
    },
    // 同步添加账单方法
    addBill(state, action){
        state.billList.push(action.payload)
    }

  }

})

// 解构actionCreater函数
const { setBillList, addBill } = billStore.actions

// 编写异步
const getBillList = () => {
  return async (dispatch) => {
    // 编写异步请求
    const res = await axios.get('http://localhost:8888/ka')
    // 触发同步reducer
    dispatch(setBillList(res.data))
  }
}
const addBillList = (data) => {
    return async (dispatch) => {
        // 不传 id，由 json-server 按现有最大 id 自增生成，并在响应中返回带 id 的数据
        const res = await axios.post('http://localhost:8888/ka', data)
        // 触发同步reducer
        dispatch(addBill(res.data))
        return res.data
    }
}

export { getBillList, addBillList }
// 导出reducer
const reducer = billStore.reducer
export default reducer