import type { ReactNode, FC } from "react";
import { memo } from "react";
interface IPcrops {
  children?: ReactNode;
}
// 直接对props进行类型约束
const Mine: FC<IPcrops> = () => {
  return <div>Mine</div>;
};

export default memo(Mine);
