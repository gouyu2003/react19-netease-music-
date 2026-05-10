import type { ReactNode, FC } from "react";
import { memo } from "react";
interface IPcrops {
  children?: ReactNode;
}
// 直接对props进行类型约束
const Album: FC<IPcrops> = () => {
  return <div>Album</div>;
};

export default memo(Album);
