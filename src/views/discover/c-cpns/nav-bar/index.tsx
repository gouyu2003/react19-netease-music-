import type { ReactNode, FC } from "react";
import { memo } from "react";
import { NavWrapped } from "./style";
import { discoverMenu } from "@/assets/data/local_data";
import { NavLink } from "react-router-dom";
interface IPcrops {
  children?: ReactNode;
}
// 直接对props进行类型约束
const NavBar: FC<IPcrops> = () => {
  return (
    <NavWrapped>
      <div className="nav wrap-v1">
        {discoverMenu.map((item) => {
          return (
            <div className="item" key={item.link}>
              <NavLink to={item.link}>{item.title}</NavLink>
            </div>
          );
        })}
      </div>
    </NavWrapped>
  );
};

export default memo(NavBar);
