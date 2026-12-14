import React from "react";
import { musicVisuals, sharedImages } from "../bridge/runtime";
import { parseMarkup } from "./parse";
import { loadModule } from "../vendor/runtime";

// 正文、表情与文字封面，支持纯文本测量和富文本渲染。
function EmojiImage(e) {
  let { code, url } = e,
    [r, i] = React.useState(false);
  return url ? (
    r ? (
      <span className="Rijirf" />
    ) : (
      <sharedImages.p
        className="OXw_AK"
        src={url}
        imageVariant="w128"
        decoding="async"
        draggable={false}
        onStatusChange={(e) => {
          "failed" === e && i(true);
        }}
      />
    )
  ) : (
    <span className="xoAs7E">
      {"["}
      {code}
      {"]"}
    </span>
  );
}
function RichText(e) {
  let { markup, emojis, className, mode: i = "rich" } = e,
    o =
      "plain" === i
        ? markup
            .replace(/\r\n/g, "\n")
            .replace(/\[center\]|\[\/center\]/g, "")
            .replace(/\[c=#[0-9a-fA-F]{3,6}\]/g, "")
            .replace(/\[\/c\]/g, "")
            .replace(/\*\*/g, "")
            .replace(/~~/g, "")
            .trim()
        : markup,
    a = React.useMemo(() => {
      let e = new Map();
      return parseMarkup(o).map((t) => {
        var n;
        let r = JSON.stringify(t),
          i = null != (n = e.get(r)) ? n : 0;
        e.set(r, i + 1);
        return {
          key: "".concat(r, "-").concat(i),
          line: t,
        };
      });
    }, [o]),
    s = ["Dc0e4t", className].filter(Boolean).join(" ");
  return (
    <div className={s}>
      {a.map((e, t) => {
        let { key, line } = e;
        return (
          <React.Fragment key={key}>
            <span className={"rich" === i && line.centered ? "rLQJAK" : undefined}>
              {line.tokens.map((e, t) => {
                let o = "".concat(key, "-").concat(e.type, "-").concat(t);
                if ("text" === e.type) {
                  if ("rich" !== i) return <React.Fragment key={o}>{e.text}</React.Fragment>;
                  let t = [
                      e.bold ? "xnvnei" : "",
                      e.strikethrough ? "spkUWN" : "",
                      e.color ? "smLQQW" : "",
                    ]
                      .filter(Boolean)
                      .join(" "),
                    n = e.color
                      ? {
                          "--markup-color": e.color,
                        }
                      : undefined;
                  return (
                    <span className={t || undefined} style={n} key={o}>
                      {e.text}
                    </span>
                  );
                }
                let a = emojis[e.code];
                return (
                  <EmojiImage
                    code={e.code}
                    url={a}
                    key={"".concat(o, "-").concat(null != a ? a : "fallback")}
                  />
                );
              })}
            </span>
            {t < a.length - 1 ? <br /> : null}
          </React.Fragment>
        );
      })}
    </div>
  );
}
let coverFormat = loadModule(9038);
function TextCover(e) {
  let {
    markup,
    emojis,
    backgroundUrl,
    backgroundVariant,
    backgroundPreviewUrl,
    gradientColor,
    textColor,
    fontSize,
    maskRange,
    maskOpacity,
    backgroundBlur,
    variant: d = "card",
    className,
  } = e;
  return (
    <musicVisuals.t2
      renderedBackgroundUrl={backgroundUrl}
      accessibility={false}
      className={className}
      logoUrl={coverFormat}
      backgroundUrl={backgroundUrl}
      backgroundVariant={backgroundVariant}
      backgroundPreviewUrl={backgroundPreviewUrl}
      preferWebp={false}
      gradientColor={gradientColor}
      textColor={textColor}
      fontSize={fontSize}
      maskRange={maskRange}
      maskOpacity={maskOpacity}
      backgroundBlur={backgroundBlur}
      variant={d}
    >
      {markup ? <RichText className="hCI8vd" markup={markup} emojis={emojis} /> : null}
    </musicVisuals.t2>
  );
}

export { RichText, TextCover };
