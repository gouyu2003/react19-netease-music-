import type { ReactNode, FC } from "react";
import { memo, useEffect, useRef, useState } from "react";
import {
  BarControl,
  BarOperator,
  BarPlayerInfo,
  PlayerBarWrapper,
} from "./style";
import { Link } from "react-router-dom";
import { message, Slider } from "antd";
import { useAppDispatch, useAppSelector } from "@/store";
import { formatTime, getImageUrlSize } from "@/utils/format";
import { shallowEqual } from "react-redux";
import { getSongPlayUrl } from "@/utils/handle-player";
import {
  changeLyricIndexAction,
  changeMusicAction,
  changePlayModeAction,
} from "../store/player";
interface IPcrops {
  children?: ReactNode;
}
// 直接对props进行类型约束
const AppPlayerBar: FC<IPcrops> = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isSliding, setIsSliding] = useState(false);
  // 用ref拿到这个audio元素的真实dom，方便调用play()/pause()控制播放
  const audioRef = useRef<HTMLAudioElement>(null);
  // 从redux拿歌曲
  const { currentSong, lyrics, lyricIndex, playMode } = useAppSelector(
    (state) => ({
      currentSong: state.player.currentSong,
      lyrics: state.player.lyrics,
      lyricIndex: state.player.lyricIndex,
      playMode: state.player.playMode,
    }),
    shallowEqual
  );
  const dispatch = useAppDispatch();
  useEffect(() => {
    // 1.播放音乐
    // 根据歌曲id获取播放地址
    audioRef.current!.src = getSongPlayUrl(currentSong.id);
    // 自动调用播放
    audioRef.current
      ?.play()
      .then(() => {
        setIsPlaying(true);
        console.log("歌曲播放成功");
      })
      .catch((err) => {
        setIsPlaying(false);
        console.log("歌曲播放失败", err);
      });

    // 2.获取歌曲的总时长
    setDuration(currentSong.dt);
  }, [currentSong]);
  // 音乐播放的进度处理
  const handleTimeUpdate = () => {
    // 获取当前的播放时间
    const currentTime = audioRef.current!.currentTime * 1000;
    // 计算进度
    if (!isSliding) {
      const progress = (currentTime / duration) * 100;
      setProgress(progress);
      setCurrentTime(currentTime);
      setIsSliding(false);
    }
    // 根据当前的时间匹配对应的歌词
    let index = lyrics.length - 1;
    for (let i = 0; i < lyrics.length; i++) {
      const lyric = lyrics[i];
      if (lyric.time > currentTime) {
        index = i - 1;
        break;
      }
    }

    // 匹配上对应歌词的index
    if (lyricIndex === index || index === -1) return;
    dispatch(changeLyricIndexAction(index));
    console.log(lyrics[index].text);

    // 展示对应的歌词
    message.open({
      content: lyrics[index].text,
      key: "lyric",
      duration: 0,
    });
  };

  const handleTimeEnded = () => {
    if (playMode === 2) {
      audioRef.current!.currentTime = 0;
      audioRef.current?.play();
    } else {
      handleChangeMusic(true);
    }
  };
  const handleChangeMusic = (isNext = true) => {
    dispatch(changeMusicAction(isNext));
  };

  const handlePlayBtnClick = () => {
    // 1.控制播放器的播放/暂停
    isPlaying
      ? audioRef.current?.pause()
      : audioRef.current?.play().catch(() => setIsPlaying(false));

    // 2.改变isplaying的状态
    setIsPlaying(!isPlaying);
  };
  const handleChangePlayMode = () => {
    let newPlayMode = playMode + 1;
    if (newPlayMode > 2) newPlayMode = 0;
    dispatch(changePlayModeAction(newPlayMode));
  };

  const handleSliderChanging = (value: number) => {
    // 目前处于拖拽状态
    setIsSliding(true);
    setProgress(value);
    const currentTime = (value / 100) * duration;
    setCurrentTime(currentTime);
  };
  const handleSliderChange = (value: number) => {
    console.log(value);
    // 获取点击位置的时间
    const currentTime = (value / 100) * duration;
    // 设置当前播放时间
    audioRef.current!.currentTime = currentTime / 1000;
    setCurrentTime(currentTime);
    setProgress(value);
    setIsSliding(false);
  };

  return (
    <PlayerBarWrapper className="sprite_playbar">
      <div className="content wrap-v2">
        <BarControl $isPlaying={isPlaying}>
          <button
            className="btn sprite_playbar prev"
            onClick={() => handleChangeMusic(false)}
          ></button>
          <button
            className="btn sprite_playbar play"
            onClick={handlePlayBtnClick}
          ></button>
          <button
            className="btn sprite_playbar next"
            onClick={() => handleChangeMusic(true)}
          ></button>
        </BarControl>
        <BarPlayerInfo>
          <Link to="/player">
            <img
              className="image"
              src={getImageUrlSize(currentSong?.al?.picUrl, 50)}
              alt=""
            ></img>
          </Link>
          <div className="info">
            <div className="song">
              <span className="song-name">{currentSong?.name}</span>
              <span className="singer-name">{currentSong?.ar?.[0]?.name}</span>
            </div>
            <div className="progress">
              <Slider
                step={0.2}
                value={progress}
                tooltip={{ formatter: null }}
                onChange={handleSliderChanging}
                onChangeComplete={handleSliderChange}
              />
              <div className="time">
                <span className="current">{formatTime(currentTime)}</span>
                <span className="divider">/</span>
                <span className="duration">{formatTime(duration)}</span>
              </div>
            </div>
          </div>
        </BarPlayerInfo>
        <BarOperator playMode={playMode}>
          <div className="left">
            <button className="btn pip"></button>
            <button className="btn sprite_playbar favor"></button>
            <button className="btn sprite_playbar share"></button>
          </div>
          <div className="right sprite_playbar">
            <button className="btn sprite_playbar volume"></button>
            <button
              className="btn sprite_playbar loop"
              onClick={handleChangePlayMode}
            ></button>
            <button className="btn sprite_playbar playlist"></button>
          </div>
        </BarOperator>
      </div>
      {/* 创建audio音频标签，这是HTML5原生音频播放器，隐藏在页面里，负责真正发出声音 */}
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTimeEnded}
      />
    </PlayerBarWrapper>
  );
};

export default memo(AppPlayerBar);
