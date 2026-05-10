import type { ReactNode, FC } from "react";
import { memo, useState } from "react";
import { Link } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { HeaderLeft, HeaderRight, HeaderWrapper } from "./style";
import headerTitles from "@/assets/data/header_titles.json";
import { Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
interface IPcrops {
  children?: ReactNode;
}
// 直接对props进行类型约束
const AppHeader: FC<IPcrops> = () => {
  // 定义组件内部的状态
  // const [currentIndex,setCurrentIndex]=useState(0)

  // 组件的展示逻辑
  function showItem(item: any) {
    if (item.type == "path") {
      return (
        <NavLink
          to={item.link}
          className={({ isActive }) => {
            return isActive ? "active" : undefined;
          }}
        >
          {item.title}
          <i className="icon sprite_01"></i>
        </NavLink>
      );
    } else {
      return (
        <a href={item.link} rel="noreferrer" target="_blank">
          {item.title}
        </a>
      );
    }
  }
  return (
    <HeaderWrapper>
      <div className="content wrap-v1">
        <HeaderLeft>
          <a className="logo sprite_01" href="/">
            网易云音乐
          </a>
          <div className="title-list">
            {headerTitles.map((item) => (
              <div className="item" key={item.title}>
                {showItem(item)}
              </div>
            ))}
          </div>
        </HeaderLeft>
        <HeaderRight>
          <span className="input">
            <Input
              className="search"
              placeholder="音乐/视频/电台/用户"
              prefix={<SearchOutlined />}
            />
          </span>
          <span className="center">创作者中心</span>
          <span className="login">登录</span>
        </HeaderRight>
      </div>
      <div className="divider"></div>
    </HeaderWrapper>
  );
};

export default memo(AppHeader);
