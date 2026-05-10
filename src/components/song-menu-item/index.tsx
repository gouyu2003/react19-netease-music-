import MenuItem from "antd/es/menu/MenuItem";
import type { ReactNode, FC } from "react";
import { memo } from "react";
import { MenuItemWrapper } from "./style";
import { formatCount, getImageUrlSize } from "@/utils/format";
interface IPcrops {
  children?: ReactNode;
  itemData: any;
}
// 直接对props进行类型约束
const SongMenuItem: FC<IPcrops> = (props) => {
  const { itemData } = props;
  return (
    <MenuItemWrapper>
      <div className="top ">
        <img src={getImageUrlSize(itemData.picUrl, 140)} alt=""></img>
        <div className="cover sprite_cover">
          <div className="info sprite_cover">
            <span>
              <i className="sprite_icon headset"></i>
              <span className="count">{formatCount(itemData.playCount)}</span>
            </span>
            <i className="sprite_icon play"></i>
          </div>
        </div>
      </div>
      <div className="bottom">{itemData.name}</div>
    </MenuItemWrapper>
  );
};

export default memo(SongMenuItem);
