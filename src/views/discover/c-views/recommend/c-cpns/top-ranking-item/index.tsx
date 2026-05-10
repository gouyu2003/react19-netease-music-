import type { ReactNode, FC } from "react";
import { memo } from "react";
import { RankingItemWrapper } from "./style";
import { getImageUrlSize } from "@/utils/format";
import { fetchCurrentSongAction } from "@/views/player/store/player";
import { useAppDispatch } from "@/store";

interface IPcrops {
  children?: ReactNode;
  itemData: any;
}

// 直接对props进行类型约束
const TopRankingItem: FC<IPcrops> = (props) => {
  const { itemData } = props;
  const { tracks = [] } = itemData;
  const dispatch = useAppDispatch();
  function handlePlayClick(id: number) {
    dispatch(fetchCurrentSongAction(id));
  }
  return (
    <RankingItemWrapper>
      <div className="header">
        <div className="image">
          <img src={getImageUrlSize(itemData.coverImgUrl, 80)} alt="" />
          <a href="" className="sprite_cover"></a>
        </div>
        <div className="info">
          <div className="name">{itemData.name}</div>
          <div>
            <button className="sprite_02 btn play"></button>
            <button className="sprite_02 btn favor"></button>
          </div>
        </div>
      </div>
      <div className="list">
        {/* 只展示前10条数据 */}
        {tracks.slice(0, 10).map((item: any, index: number) => {
          return (
            <div key={item.id} className="item">
              <div className="index">{index + 1}</div>
              <div className="info">
                <div className="name">{item.name}</div>
                <div className="operate">
                  <button
                    className="btn sprite_02 play"
                    onClick={() => handlePlayClick(item.id)}
                  ></button>
                  <button className="btn sprite_icon2 addto"></button>
                  <button className="btn sprite_02 favor"></button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="footer">
        <a href="#/discover/ranking">查看全部 &gt;</a>
      </div>
    </RankingItemWrapper>
  );
};

export default memo(TopRankingItem);
