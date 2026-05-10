// 传入歌曲id，返回可播放的音乐url
export function getSongPlayUrl(id: number) {
  return `https://music.163.com/song/media/outer/url?id=${id}.mp3`;
}
