import hyRequest from "@/service";
import type { ReactNode, FC } from "react";
import { memo, useEffect, useState } from "react";
interface IPcrops {
  children?: ReactNode;
}
// 直接对props进行类型约束
const Recommend: FC<IPcrops> = () => {
  const [banners, setBanners] = useState<any[]>([]);

  //测试网络请求
  useEffect(() => {
    hyRequest
      .get({
        url: "/banner",
      })
      .then((res) => {
        setBanners(res.banners);
      });
  }, []);
  return (
    <div>
      {banners.map((item, index) => {
        return (
          <div key={index}>
            <h3>{item.typeTitle}</h3>
          </div>
        );
      })}
    </div>
  );
};

export default memo(Recommend);
