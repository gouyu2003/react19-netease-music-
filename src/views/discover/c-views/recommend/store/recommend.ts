import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getArtistList,
  getBanners,
  getHotRecommend,
  getNewAlbum,
  getPlaylistDetail,
} from "../service/recommend";
export const fetchBannerDataAction = createAsyncThunk(
  "banners",
  async (arg, { dispatch }) => {
    const res = await getBanners();
    console.log(res);
    dispatch(changeBanners(res.banners));
  }
);
export const fetchHotRecommendAction = createAsyncThunk(
  "hotRecommend",
  async (arg, { dispatch }) => {
    const res = await getHotRecommend(8);
    console.log(res);
    dispatch(changeHotRecommendAction(res.result));
  }
);
export const fetchNewAlbumAction = createAsyncThunk(
  "newAlbum",
  async (arg, { dispatch }) => {
    const res = await getNewAlbum();
    console.log(res);
    dispatch(changeNewAlbumsAction(res.albums));
  }
);
const rankingIds = [19723756, 3779629, 2884035];
export const fetchRankingDataAction = createAsyncThunk(
  "rankingData",
  async (arg, { dispatch }) => {
    const promises: Promise<any>[] = [];
    for (const id of rankingIds) {
      promises.push(getPlaylistDetail(id));
    }
    Promise.all(promises).then((res) => {
      const playlists = res
        .filter((item) => item.playlist)
        .map((item) => item.playlist);
      dispatch(changeRankingsAction(playlists));
    });
  }
);

export const fetchArtistListAction = createAsyncThunk(
  "artistList",
  async (arg, { dispatch }) => {
    const res = await getArtistList(5);
    console.log(res);
    dispatch(changeSettleSingersAction(res.artists));
  }
);

interface IRecommendState {
  banners: any[];
  hotRecommends: any[];
  newAlbums: any[];
  rankings: any[];
  settleSingers: any[];
}
const initialState: IRecommendState = {
  banners: [],
  hotRecommends: [],
  newAlbums: [],
  rankings: [],
  settleSingers: [],
};
const recommendSlice = createSlice({
  name: "recommend",
  initialState,
  reducers: {
    changeBanners(state, { payload }) {
      state.banners = payload;
    },
    changeHotRecommendAction(state, { payload }) {
      state.hotRecommends = payload;
    },
    changeNewAlbumsAction(state, { payload }) {
      state.newAlbums = payload;
    },
    changeRankingsAction(state, { payload }) {
      state.rankings = payload;
    },
    changeSettleSingersAction(state, { payload }) {
      state.settleSingers = payload;
    },
  },
});

export const {
  changeBanners,
  changeHotRecommendAction,
  changeNewAlbumsAction,
  changeRankingsAction,
  changeSettleSingersAction,
} = recommendSlice.actions;
export default recommendSlice.reducer;
