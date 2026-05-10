import type { ReactNode, FC } from "react";
import { memo } from "react";
import { AlbumItemWrapper } from "./style";
import { getImageUrlSize } from "@/utils/format";
interface IPcrops {
  children?: ReactNode;
  itemData?: any;
}
// 直接对props进行类型约束
const NewAlbumItem: FC<IPcrops> = (props) => {
  const { itemData } = props;
  return (
    <AlbumItemWrapper>
      <div className="top">
        <img src={getImageUrlSize(itemData.picUrl, 100)} alt=""></img>
        <a href="" className="cover sprite_cover"></a>
      </div>
      <div className="bottom">
        <div className="name">{itemData.name}</div>
        <div className="artist">{itemData.artist.name}</div>
      </div>
    </AlbumItemWrapper>
  );
};

export default memo(NewAlbumItem);
