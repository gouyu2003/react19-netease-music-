import type { ReactNode, FC } from "react";
import { memo } from "react";
import { LoginWrapper } from "./style";
interface IPcrops {
  children?: ReactNode;
}
// 直接对props进行类型约束
const UserLogin: FC<IPcrops> = () => {
  return (
    <LoginWrapper className="sprite_02">
      <p className="desc">
        登录网易云音乐，可以享受无限收藏的乐趣，并且无限同步到手机
      </p>
      <a href="#/login" className="sprite_02">
        用户登录
      </a>
    </LoginWrapper>
  );
};

export default memo(UserLogin);
