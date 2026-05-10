export interface ILyric {
  time: number;
  text: string;
}
// [02:11.842]这世界有那么多人
const timeRegExp = /\[(\d{2}):(\d{2})\.(\d{2,3})\]/;
export function parseLyric(lyricString: string) {
  // 1.拿到所有歌词行
  const lines: string[] = lyricString.split("\n");
  // 2.对每局歌词解析成对应的对象
  const lyrics: ILyric[] = [];
  for (const line of lines) {
    // 匹配结果
    const result = timeRegExp.exec(line);
    if (!result) continue;
    // 获取每一组的时间
    const time1 = Number(result[1]) * 60 * 1000;
    const time2 = Number(result[2]) * 1000;
    const time3 =
      result[3].length === 2 ? Number(result[3]) * 10 : Number(result[3]);
    const time = time1 + time2 + time3;
    console.log(time);
    // 获取每一组的歌词
    const text = line.replace(timeRegExp, "");
    lyrics.push({ time, text });
  }

  return lyrics;
}
