import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getSongDetail, getSongLyric } from "../service/player";
import { parseLyric, type ILyric } from "@/utils/parse-lyric";
import type { IRootState } from "@/store";

interface IThunkState {
  state: IRootState;
}
export const fetchCurrentSongAction = createAsyncThunk<
  void,
  number,
  { state: IRootState }
>("currentSong", (id, { dispatch, getState }) => {
  // 从列表尝试是否可以获取到这首歌
  const playSongList = getState().player.playSongList;
  const findIndex = playSongList.findIndex((item) => item.id === id);
  if (findIndex === -1) {
    //没有找到相同的
    // 1.获取歌曲信息
    getSongDetail(id).then((res) => {
      if (!res.songs.length) return;
      const song = res.songs[0];
      //2.将song放到currentSong中
      const newPlaySongList = [...playSongList];
      newPlaySongList.push(song);
      dispatch(changeCurrentSongAction(song));
      dispatch(changePlaySongListAction(newPlaySongList));
      dispatch(changePlaySongIndexAction(newPlaySongList.length - 1));
    });
  } else {
    //  找到了相同的item
    const song = playSongList[findIndex];
    dispatch(changeCurrentSongAction(song));
    dispatch(changePlaySongIndexAction(findIndex));
  }

  // 1.获取歌曲信息
  getSongDetail(id).then((res) => {
    // 1.获取song
    if (!res.songs.length) return;
    const song = res.songs[0];
    console.log(song);

    // 2.将song放到currentSong中
    dispatch(changeCurrentSongAction(song));
  });
  // 2.获取歌词数据
  getSongLyric(id).then((res) => {
    // 获取歌词字符串
    const lyricString = res.lrc.lyric;
    const lyrics = parseLyric(lyricString);
    dispatch(changeLyricsAction(lyrics));
  });
});

export const changeMusicAction = createAsyncThunk<void, boolean, IThunkState>(
  "changemusic",
  (isNext, { dispatch, getState }) => {
    // 1.获取state中的数据
    const player = getState().player;
    const playMode = player.playMode;
    const songIndex = player.playSongIndex;
    const songList = player.playSongList;
    // 根据不同的mode计算不同的下一首歌曲的索引
    let newIndex = songIndex;
    if (playMode === 1) {
      //随机
      newIndex = Math.floor(Math.random() * songList.length);
    } else {
      //单曲循环和顺序播放
      newIndex = isNext ? songIndex + 1 : songIndex - 1;
      // 越界判断
      if (newIndex >= songList.length - 1) {
        newIndex = 0;
      }
      if (newIndex < 0) {
        newIndex = songList.length - 1;
      }
    }
    // 获取当前歌曲
    const song = songList[newIndex];
    dispatch(changeCurrentSongAction(song));
    dispatch(changePlaySongIndexAction(newIndex));

    // 请求新的歌词
    getSongLyric(song.id).then((res) => {
      const lyricString = res.lrc.lyric;
      const lyrics = parseLyric(lyricString);
      dispatch(changeLyricsAction(lyrics));
    });
  }
);
interface IPlayerState {
  currentSong: any;
  lyrics: ILyric[];
  lyricIndex: number;
  playSongList: any[];
  playSongIndex: number;
  playMode: number;
}
const initialState: IPlayerState = {
  currentSong: {},
  lyrics: [],
  lyricIndex: -1,
  playSongList: [
    {
      name: "人字拖",
      mainTitle: null,
      additionalTitle: null,
      id: 3375826417,
      pst: 0,
      t: 0,
      ar: [
        {
          id: 5781,
          name: "薛之谦",
          tns: [],
          alias: [],
        },
      ],
      alia: [],
      pop: 100,
      st: 0,
      rt: "",
      fee: 8,
      v: 38,
      crbt: null,
      cf: "",
      al: {
        id: 373448570,
        name: "人字拖",
        picUrl:
          "https://p4.music.126.net/Mr-JTZqfbGJ_9Rj88kAzVA==/109951173138463665.jpg",
        tns: [],
        pic_str: "109951173138463665",
        pic: 109951173138463660,
      },
      dt: 269881,
      h: {
        br: 320000,
        fid: 0,
        size: 10798125,
        vd: -30972,
        sr: 48000,
      },
      m: {
        br: 192000,
        fid: 0,
        size: 6478893,
        vd: -28372,
        sr: 48000,
      },
      l: {
        br: 128000,
        fid: 0,
        size: 4319277,
        vd: -26648,
        sr: 48000,
      },
      sq: {
        br: 754894,
        fid: 0,
        size: 25471433,
        vd: -30969,
        sr: 48000,
      },
      hr: {
        br: 1518198,
        fid: 0,
        size: 51221642,
        vd: -30969,
        sr: 48000,
      },
      a: null,
      cd: "01",
      no: 1,
      rtUrl: null,
      ftype: 0,
      rtUrls: [],
      djId: 0,
      copyright: 1,
      s_id: 0,
      mark: 17716748288,
      originCoverType: 1,
      originSongSimpleData: null,
      tagPicList: null,
      resourceState: true,
      version: 4,
      songJumpInfo: null,
      entertainmentTags: null,
      awardTags: null,
      displayTags: null,
      artistClassics: false,
      markTags: [],
      songFeature: null,
      single: 0,
      noCopyrightRcmd: null,
      mv: 0,
      rtype: 0,
      rurl: null,
      mst: 9,
      cp: 2708760,
      publishTime: 1777478400000,
    },
    {
      name: "例外",
      mainTitle: null,
      additionalTitle: null,
      id: 1887893189,
      pst: 0,
      t: 0,
      ar: [
        {
          id: 840134,
          name: "刘瑞琦",
          tns: [],
          alias: [],
        },
      ],
      alia: [],
      pop: 100,
      st: 0,
      rt: "",
      fee: 8,
      v: 51,
      crbt: null,
      cf: "",
      al: {
        id: 134920640,
        name: "例外",
        picUrl:
          "https://p4.music.126.net/jYz17ViyPEkgHt2B63Ju8A==/109951166531182770.jpg",
        tns: [],
        pic_str: "109951166531182770",
        pic: 109951166531182770,
      },
      dt: 263112,
      h: {
        br: 320001,
        fid: 0,
        size: 10526445,
        vd: -47609,
        sr: 48000,
      },
      m: {
        br: 192001,
        fid: 0,
        size: 6315885,
        vd: -45016,
        sr: 48000,
      },
      l: {
        br: 128001,
        fid: 0,
        size: 4210605,
        vd: -43304,
        sr: 48000,
      },
      sq: {
        br: 941933,
        fid: 0,
        size: 30979254,
        vd: -47605,
        sr: 48000,
      },
      hr: {
        br: 1711866,
        fid: 0,
        size: 56301568,
        vd: -47600,
        sr: 48000,
      },
      a: null,
      cd: "01",
      no: 0,
      rtUrl: null,
      ftype: 0,
      rtUrls: [],
      djId: 0,
      copyright: 0,
      s_id: 0,
      mark: 17716748288,
      originCoverType: 1,
      originSongSimpleData: null,
      tagPicList: null,
      resourceState: true,
      version: 17,
      songJumpInfo: null,
      entertainmentTags: null,
      awardTags: null,
      displayTags: null,
      artistClassics: false,
      markTags: [],
      songFeature: null,
      single: 0,
      noCopyrightRcmd: null,
      mv: 0,
      rtype: 0,
      rurl: null,
      mst: 9,
      cp: 0,
      publishTime: 0,
    },
  ],
  playSongIndex: -1,
  playMode: 0, //0:顺序播放 1:随机播放 2:循环播放
};
const playerSlice = createSlice({
  name: "player",
  initialState,
  reducers: {
    changeCurrentSongAction(state, { payload }) {
      state.currentSong = payload;
    },
    changeLyricsAction(state, { payload }) {
      state.lyrics = payload;
    },
    changeLyricIndexAction(state, { payload }) {
      state.lyricIndex = payload;
    },
    changePlaySongIndexAction(state, { payload }) {
      state.playSongIndex = payload;
    },
    changePlaySongListAction(state, { payload }) {
      state.playSongList = payload;
    },
    changePlayModeAction(state, { payload }) {
      state.playMode = payload;
    },
  },
});
export const {
  changeCurrentSongAction,
  changeLyricsAction,
  changeLyricIndexAction,
  changePlaySongIndexAction,
  changePlaySongListAction,
  changePlayModeAction,
} = playerSlice.actions;
export default playerSlice.reducer;
