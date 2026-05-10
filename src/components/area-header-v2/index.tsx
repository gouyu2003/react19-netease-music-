import type { ReactNode, FC } from "react";
import { memo } from "react";
import { HeaderV2Wrapper } from "./style";
interface IPcrops {
  children?: ReactNode;
  title?: string;
  moreText?: string;
  moreLink?: string;
}
// 直接对props进行类型约束
const AreaHeaderV2: FC<IPcrops> = (props) => {
  const { title = "默认标题", moreText, moreLink } = props;
  return (
    <HeaderV2Wrapper>
      <h3 className="title">{title}</h3>
      {moreText && moreLink && <a href={moreLink}>{moreText}</a>}
    </HeaderV2Wrapper>
  );
};

export default memo(AreaHeaderV2);
