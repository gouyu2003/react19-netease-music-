import type { ReactNode, FC } from "react";
import { memo } from "react";
import { SingerWrapper } from "./style";
import AreaHeaderV2 from "@/components/area-header-v2";
import { useSelector } from "react-redux";
import { useAppSelector } from "@/store";
import { getImageUrlSize } from "@/utils/format";
interface IPcrops {
  children?: ReactNode;
}
// 直接对props进行类型约束
const SettleSinger: FC<IPcrops> = () => {
  // 从store中获取入驻歌手数据
  const { settleSingers } = useAppSelector((state) => ({
    settleSingers: state.recommend.settleSingers,
  }));
  return (
    <SingerWrapper>
      <AreaHeaderV2
        title="入驻歌手"
        moreText="查看全部&gt;"
        moreLink="#/discover/artist"
      />
      <div className="artists">
        {settleSingers.map((item) => {
          return (
            <a href="#/discover/artist" className="item" key={item.id}>
              <img src={getImageUrlSize(item.picUrl, 62)} alt=""></img>
              <div className="info">
                <div className="name">{item.name}</div>
                <div className="alias">{item.alias.join(" ")}</div>
              </div>
            </a>
          );
        })}
      </div>
      <div className="apply-for">
        <a href="#">申请成为网易音乐人</a>
      </div>
    </SingerWrapper>
  );
};

export default memo(SettleSinger);
