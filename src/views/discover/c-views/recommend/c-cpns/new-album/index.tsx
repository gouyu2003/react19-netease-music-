import type { ReactNode, FC } from "react";
import { memo, useRef } from "react";
import { AlbumWrapper } from "./style";
import AreaHeaderV1 from "@/components/area-header-v1";
import { Carousel } from "antd";
import type { CarouselRef } from "antd/es/carousel";
import { useAppSelector } from "@/store";
import { shallowEqual } from "react-redux";
import NewAlbumItem from "@/components/new-album-item";
interface IPcrops {
  children?: ReactNode;
}
// 直接对props进行类型约束
const NewAlbum: FC<IPcrops> = () => {
  const bannerRef = useRef<CarouselRef>(null);
  // 从store中获取数据
  const { newAlbums } = useAppSelector(
    (state) => ({
      newAlbums: state.recommend.newAlbums,
    }),
    shallowEqual
  );
  const handlePrevClick = () => {
    bannerRef.current?.prev();
  };
  const handleNextClick = () => {
    bannerRef.current?.next();
  };
  return (
    <AlbumWrapper>
      <AreaHeaderV1 title="新碟上架" moreLink="/discover/album" />
      <div className="content">
        <button
          className="sprite_02 arrow arrow-left "
          onClick={handlePrevClick}
        ></button>
        <div className="banner">
          <Carousel ref={bannerRef} dots={false} speed={2000}>
            {[0, 1].map((item) => {
              return (
                <div key={item}>
                  <div className="album-list">
                    {newAlbums.slice(item * 5, (item + 1) * 5).map((album) => {
                      return (
                        <NewAlbumItem
                          key={album.id}
                          itemData={album}
                        ></NewAlbumItem>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </Carousel>
        </div>
        <button
          className="sprite_02 arrow arrow-right "
          onClick={handleNextClick}
        ></button>
      </div>
    </AlbumWrapper>
  );
};

export default memo(NewAlbum);
