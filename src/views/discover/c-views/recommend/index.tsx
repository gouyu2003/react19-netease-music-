import type { ReactNode, FC } from "react";
import { memo, useEffect } from "react";
import {
  fetchArtistListAction,
  fetchBannerDataAction,
  fetchHotRecommendAction,
  fetchNewAlbumAction,
  fetchRankingDataAction,
} from "./store/recommend";
import { useAppDispatch } from "@/store";
import TopBanner from "./c-cpns/top-banner";
import { RecommendWrapper } from "./style";
import HotRecommend from "./c-cpns/hot-recommend";
import NewAlbum from "./c-cpns/new-album";
import TopRanking from "./c-cpns/top-ranking";
import UserLogin from "./c-cpns/user-login";
import SettleSinger from "./c-cpns/settle-singer";
import HotAnchor from "./c-cpns/hot-anchor";
interface IPcrops {
  children?: ReactNode;
}
// 直接对props进行类型约束
const Recommend: FC<IPcrops> = () => {
  //发起请求获取banner数据
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(fetchBannerDataAction());
    dispatch(fetchHotRecommendAction());
    dispatch(fetchNewAlbumAction());
    dispatch(fetchRankingDataAction());
    dispatch(fetchArtistListAction());
  }, []);
  //render函数的返回jsx
  return (
    <RecommendWrapper>
      <TopBanner />
      <div className="content wrap-v2">
        <div className="left">
          <HotRecommend />
          <NewAlbum />
          <TopRanking />
        </div>
        <div className="right">
          <UserLogin />
          <SettleSinger />
          <HotAnchor />
        </div>
      </div>
    </RecommendWrapper>
  );
};

export default memo(Recommend);
