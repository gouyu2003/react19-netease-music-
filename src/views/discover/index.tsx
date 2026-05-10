import type { ReactNode, FC } from "react";
import { memo, Suspense } from "react";
import { Link, Outlet } from "react-router-dom";
import NavBar from "./c-cpns/nav-bar";
interface IPcrops {
  children?: ReactNode;
}
// 直接对props进行类型约束
const Discover: FC<IPcrops> = () => {
  return (
    <div>
      <NavBar />
      <Suspense fallback="loading...">
        <Outlet />
      </Suspense>
    </div>
  );
};

export default memo(Discover);
