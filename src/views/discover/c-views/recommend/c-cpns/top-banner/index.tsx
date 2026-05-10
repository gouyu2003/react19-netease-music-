import { useAppSelector } from "@/store";
import type { ReactNode, FC } from "react";
import { memo, useRef, useState } from "react";
import { shallowEqual } from "react-redux";
import { BannerControl, BannerLeft, BannerRight, BannerWrapper } from "./style";
import { Carousel } from "antd";
import classNames from "classnames";
import type { CarouselRef } from "antd/es/carousel";
interface IPcrops {
  children?: ReactNode;
}
// 直接对props进行类型约束
const TopBanner: FC<IPcrops> = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const bannerRef = useRef<CarouselRef>(null);
  // 从store中获取数据
  const { banners } = useAppSelector(
    (state) => ({
      banners: state.recommend.banners,
    }),
    shallowEqual
  );
  // 事件处理函数
  // const handleBeforeChange = (from: number, to: number) => {
  //   setCurrentIndex(-1);
  // };
  const handleAfterChange = (current: number) => {
    console.log(current);
    setCurrentIndex(current);
  };
  const handlePrevClick = () => {
    bannerRef.current?.prev();
  };
  const handleNextClick = () => {
    bannerRef.current?.next();
  };
  // 获取背景图片
  let bgImageUrl;
  if (currentIndex >= 0 && banners.length > 0) {
    bgImageUrl = banners[currentIndex]?.imageUrl + "?imageView&blur=40x20";
  }

  // console.log(bgImageUrl);

  return (
    <BannerWrapper
      style={{
        background: `url(${bgImageUrl}) center center/6000px`,
        transition: "background-image 0.8s ease-in-out",
      }}
    >
      <div className="banner wrap-v2">
        <BannerLeft>
          <Carousel
            autoplay
            // dots={false}
            effect="fade"
            ref={bannerRef}
            // beforeChange={handleBeforeChange}
            afterChange={handleAfterChange}
          >
            {banners.map((item) => (
              <div className="banner-item" key={item.imageUrl}>
                <img
                  className="image"
                  src={item.imageUrl}
                  alt={item.typeTitle}
                ></img>
              </div>
            ))}
          </Carousel>
          {/* <ul className="dots">
            {banners.map((item, index) => {
              return (
                <li key={item.imageUrl}>
                  <span
                    className={classNames("item", {
                      active: index === currentIndex,
                    })}
                  ></span>
                </li>
              );
            })}
          </ul> */}
        </BannerLeft>
        <BannerRight></BannerRight>
        <BannerControl>
          <button className="btn left" onClick={handlePrevClick}></button>
          <button className="btn right" onClick={handleNextClick}></button>
        </BannerControl>
      </div>
    </BannerWrapper>
  );
};

export default memo(TopBanner);
