import type { ReactNode, FC } from "react";
import { memo } from "react";
interface IPcrops {
  children?: ReactNode;
}
// 直接对props进行类型约束
const AppFooter: FC<IPcrops> = () => {
  return <h2>Footer</h2>;
};

export default memo(AppFooter);
