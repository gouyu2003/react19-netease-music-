import { createSlice } from "@reduxjs/toolkit";
interface IState {
  count: number;
  message: string;
  address: string;
  height: number;
  direction: "left" | "right" | "up" | "down";
  names: string[];
}
const initialState: IState = {
  count: 100,
  message: "Hello Redux",
  address: "北京",
  height: 100,
  direction: "left",
  names: ["张三", "李四", "王五"],
};
const counterSlice = createSlice({
  name: "counter",
  initialState: initialState,
  reducers: {
    changeMessageAction(state, { payload }) {
      state.message = payload;
    },
  },
});
export const { changeMessageAction } = counterSlice.actions;
export default counterSlice.reducer;
