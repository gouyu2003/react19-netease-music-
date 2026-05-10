import type { ReactNode, FC } from "react";
import { memo } from "react";
interface IPcrops {
  children?: ReactNode;
}
// 直接对props进行类型约束
const Ranking: FC<IPcrops> = () => {
  return <div>Ranking</div>;
};

export default memo(Ranking);
