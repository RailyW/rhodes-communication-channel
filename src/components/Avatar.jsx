import { loadModule } from "../vendor/runtime";
import React from "react";
import { sharedImages } from "../bridge/runtime";

// 头像加载及默认图片回退，保留原版装饰。
let avatarPlaceholder = loadModule(507);
function AvatarImage(e) {
  let { src, loading, imageVariant } = e,
    [i, o] = React.useState(false);
  return (
    <sharedImages.p
      className={"".concat("ZsJO5C", " ").concat(i ? "XGpRCp" : "")}
      src={src}
      imageVariant={imageVariant}
      preferWebp={false}
      loading={loading}
      onStatusChange={(e) => o("loaded" === e)}
    />
  );
}
function Avatar(e) {
  let { src, className, loading, imageVariant: i = "w96" } = e;
  return (
    <span className={"".concat("Kjwo1p", " ").concat(null != className ? className : "")}>
      <sharedImages.p className="W8TC2n" src={avatarPlaceholder} loading="eager" />
      {src && <AvatarImage src={src} loading={loading} imageVariant={i} key={src} />}
    </span>
  );
}
function CardDecoration() {
  return (
    <span className="A3f1yt">
      <svg className="asjtEW" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="clip-back">
            <path
              d="M0 0h20v20H0V0z M3 4.5a1.5 1.5 0 0 1 1.5-1.5h7a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5H4.5a1.5 1.5 0 0 1-1.5-1.5V4.5z"
              clipRule="evenodd"
            />
          </clipPath>
        </defs>
        <g className="fXxJRB">
          <rect
            x="6"
            y="6"
            width="10"
            height="10"
            rx="1.5"
            stroke={"#fff"}
            strokeWidth="1"
            fill="none"
            clipPath={"url(#clip-back)"}
          />
          <rect x="3" y="3" width="10" height="10" rx="1.5" stroke={"#fff"} strokeWidth="1" fill="none" />
        </g>
      </svg>
    </span>
  );
}

export { Avatar, CardDecoration };
