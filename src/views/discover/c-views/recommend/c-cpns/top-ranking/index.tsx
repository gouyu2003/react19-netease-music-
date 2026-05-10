import type { ReactNode, FC } from "react";
import { memo } from "react";
import { RankingWrapper } from "./style";
import AreaHeaderV1 from "@/components/area-header-v1";
import { useAppSelector } from "@/store";
import TopRankingItem from "../top-ranking-item";
import { shallowEqual } from "react-redux";
interface IPcrops {
  children?: ReactNode;
}
// 直接对props进行类型约束
const TopRanking: FC<IPcrops> = () => {
  const { rankings = [] } = useAppSelector(
    (state) => ({
      rankings: state.recommend.rankings,
    }),
    shallowEqual
  );
  return (
    <RankingWrapper>
      <AreaHeaderV1 title="榜单" moreLink="/discover/ranking" />
      <div className="content">
        {rankings.map((item) => {
          return <TopRankingItem key={item.id} itemData={item} />;
        })}
      </div>
    </RankingWrapper>
  );
};

export default memo(TopRanking);
