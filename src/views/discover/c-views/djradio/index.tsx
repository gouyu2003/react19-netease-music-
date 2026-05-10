import type { ReactNode, FC } from "react";
import { memo } from "react";
interface IPcrops {
  children?: ReactNode;
}
// 直接对props进行类型约束
const DjRadio: FC<IPcrops> = () => {
  return <div>DjRadio</div>;
};

export default memo(DjRadio);
