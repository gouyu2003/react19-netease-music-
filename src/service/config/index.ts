// 1.手动切换
/// <reference types="node" />
let BASE_URL = "";
// export const BASE_URL = "http://localhost:3000";
export const TIME_OUT = 10000;

//2.依赖当前环境
if (import.meta.env.MODE === "development") {
  // 开发环境（npm run dev）：本地后端地址（你现在的服务）
  BASE_URL = "http://localhost:3000";
} else {
  // 生产环境（npm run build 打包后）：上线后的后端地址（你后续部署后端后改这里）
  BASE_URL = "https://你的线上后端域名"; // 比如你部署到服务器后的地址
}
export { BASE_URL };
