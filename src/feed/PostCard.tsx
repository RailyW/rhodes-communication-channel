import type { CardModel } from "../posts/model";
import type { Emojis } from "../posts/types";

import { loadModule } from "../vendor/runtime";
import React from "react";
import { fontsReady, onLayoutChange } from "../text/measurement";
import { LayoutObserver } from "../vendor/resize";
import { RichText, TextCover } from "../text/RichText";
import { useChannelViewport } from "../viewport";
import { postFormat, sharedImages } from "../bridge/runtime";
import { MediaStatus, lookupImageStatus, updateImageStatus } from "../image/TransitionCover";
import { logicalRect } from "../image/geometry";
import { EditButton } from "../creator/EditButton";
import { translations } from "../i18n";
import { Avatar, CardDecoration } from "../components/Avatar";
import { MusicCardCover } from "../music/MusicCardCover";
import { markupUtils } from "../text/parse";
import { FavoriteButton, FavoriteSummary } from "../posts/FavoriteButton";

/** 点击时的静态快照和逻辑坐标，旋转后仍可用于详情的返回动画。 */
export interface CardSelection {
  id: string;
  type: CardModel["type"];
  note: CardModel;
  origin: {
    rect: Pick<DOMRect, "left" | "top" | "width" | "height">;
    borderRadius: number;
    sourceElement: HTMLDivElement;
    musicFrameUrl: string | null;
    musicCoverStatus: string | null;
    pictureLoadStatus: string | null;
    pictureFrameUrl: string | null;
    textBackgroundUrl: string | null;
  };
}
interface CardProps {
  item: CardModel;
  emojis: Emojis;
  username?: string;
  layoutWidth: number;
  isPreview?: boolean;
  onLike(id: string): void;
  onOpen(selection: CardSelection): void;
}

// 官方与自创动态共用的卡片，点击时采集过渡所需的位置与图像。
var cardClass = "SEqXKk",
  summaryClass = "jBbOkT";
const playIcon = loadModule(88);
const textMeasurements = new WeakMap();

// 一个富文本行可能包含多个矩形，按顶部坐标去重，保留原版 1px 容差。
function countLines(element: Element) {
  const tops: number[] = [];
  for (const rect of element.getClientRects()) {
    if (rect.width <= 0 && rect.height <= 0) continue;
    if (tops.every((top) => Math.abs(top - rect.top) >= 1)) tops.push(rect.top);
  }
  return Math.max(tops.length, 1);
}

// 字体就绪后按表情映射、列宽和原文缓存两行省略判断。缩放时下一帧重新测量。
function MeasureMarkup({ markup, emojis, width }: { markup: string; emojis: Emojis; width: number }) {
  const wrapper = React.useRef<HTMLDivElement>(null);
  React.useLayoutEffect(() => {
    const container = wrapper.current;
    const text = container?.firstElementChild;
    if (!container || !(text instanceof HTMLElement)) return;
    const apply = (clipped: boolean) => {
      if (clipped) text.dataset.ellipsize = "true";
      else delete text.dataset.ellipsize;
    };
    const measure = () => {
      apply(false);
      let lines = 0;
      for (const line of text.children) {
        if (line.tagName !== "SPAN") continue;
        lines += countLines(line);
        if (lines >= 2) break;
      }
      apply(lines > 2);
      return lines > 2;
    };
    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    const loaded = fontsReady();
    if (!textMeasurements.has(emojis)) textMeasurements.set(emojis, new Map());
    const cache = textMeasurements.get(emojis);
    const key = Math.round(width) + "|" + markup;
    if (cache.has(key)) apply(cache.get(key));
    else {
      const clipped = measure();
      if (loaded) {
        if (cache.size >= 500) cache.clear();
        cache.set(key, clipped);
      }
    }
    const observer = new LayoutObserver(onLayoutChange(schedule, loaded));
    observer.observe(container);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [emojis, markup, width]);

  return (
    <div ref={wrapper} className="YKlgPh">
      <RichText className="BmIMGe" markup={markup} emojis={emojis} mode="plain" />
    </div>
  );
}

/** 展开时冻结卡片显示数据，避免点赞、换图等更新打断飞入动画。 */
function snapshotCard(item: CardModel): CardModel {
  const cover = item.coverParams;
  const coverParams =
    cover?.type === "music"
      ? {
          ...cover,
          fluid: {
            ...cover.fluid,
            colorOverrides: cover.fluid.colorOverrides ? { ...cover.fluid.colorOverrides } : undefined,
          },
        }
      : cover
        ? { ...cover }
        : null;
  return {
    ...item,
    coverParams,
    author: { ...item.author },
    likedByUsers: item.likedByUsers.map((user) => ({ ...user })),
  };
}

export const PostCard = React.memo(function PostCard({
  item,
  emojis,
  username,
  layoutWidth,
  isPreview = false,
  onLike,
  onOpen,
}: CardProps) {
  const viewport = useChannelViewport();
  const cover = React.useRef<HTMLDivElement>(null);
  const music = React.useRef<{ captureFrame(): string | null }>(null);
  const picture = React.useRef<HTMLImageElement>(null);
  const variant = postFormat.Dy(layoutWidth, window.devicePixelRatio);
  const [statuses, setStatuses] = React.useState<Record<string, string>>({});
  const [musicStatus, setMusicStatus] = React.useState("loading");
  const hasText = postFormat.tC(item.content).trim().length > 0;
  const textStyle = item.coverParams?.type === "text" ? item.coverParams : null;
  const fluid = item.coverParams?.type === "music" ? item.coverParams.fluid : postFormat.C6;
  const ratio =
    item.type === "text" ? postFormat.PQ : item.type === "music" ? postFormat.vp : item.coverAspectRatio;
  const ratioStyle = { "--ratio-padding": 100 / Math.max(ratio, 0.01) + "%" } as React.CSSProperties;
  // 以真实请求地址为键。旋转后即使分辨率档位变化，同一张图仍然沿用已加载状态。
  const url = postFormat.ql(item.coverUrl, variant, "compatible");
  const status = lookupImageStatus(statuses, url);

  const openDetail = React.useCallback(() => {
    const element = cover.current;
    if (!element) return;
    const { left, top, width, height } = logicalRect(element.getBoundingClientRect(), viewport);
    const radius = Number.parseFloat(getComputedStyle(element).borderTopLeftRadius);
    onOpen({
      id: item.id,
      type: item.type,
      note: snapshotCard(item),
      origin: {
        rect: { left, top, width, height },
        borderRadius: Number.isFinite(radius) ? radius : 0,
        sourceElement: element,
        musicFrameUrl: item.type === "music" ? (music.current?.captureFrame() ?? null) : null,
        musicCoverStatus: item.type === "music" ? musicStatus : null,
        pictureLoadStatus: item.type === "pic" ? status : null,
        pictureFrameUrl:
          item.type === "pic" ? picture.current?.currentSrc || picture.current?.src || null : null,
        textBackgroundUrl:
          item.type === "text" ? (element.querySelector("image")?.getAttribute("href") ?? null) : null,
      },
    });
  }, [status, item, viewport, musicStatus, onOpen]);

  return (
    <article
      className="zC9THF"
      data-backdrop-card={item.id}
      data-entry-cover-status={
        "pic" === item.type ? status : "music" === item.type ? musicStatus : undefined
      }
    >
      {/* 只有本机发布的作品显示编辑入口，不改变原频道卡片或导出的图片。 */}
      <EditButton item={item} />
      <button type="button" className="fTW7ae" data-note-card={true} onClick={openDetail} />
      <div className="FE3vnx">
        <div className="x1KKX1">
          <span className="dhC21l">{item.category}</span>
          {item.categoryLabels && item.categoryLabels.length > 0 && (
            <span className="x11OIu">{item.categoryLabels.join(" \xb7 ")}</span>
          )}
        </div>
        {isPreview && <span className="lL_sL7">{translations.get("preview.badge")}</span>}
      </div>
      <div className="CaTFnI">
        <div className="ba6HNy">
          <Avatar className="bebV3M" src={item.author.avatar} loading="eager" imageVariant="w96" />
          <span
            className="VRUddc"
            style={
              {
                "--author-name-color": item.authorNameColor ?? undefined,
              } as React.CSSProperties
            }
          >
            {item.author.name}
          </span>
        </div>
        {"pic" === item.type && item.imageCount > 1 && (
          <div className="Rx9zSy">
            <CardDecoration />
          </div>
        )}
        {"text" === item.type && (
          <div ref={cover} className={cardClass} data-backdrop-cover={true} style={ratioStyle}>
            <TextCover
              className={"".concat("_bOO_c", " ").concat(summaryClass)}
              markup={item.coverMarkup}
              emojis={emojis}
              backgroundUrl={item.coverUrl}
              backgroundVariant={variant}
              gradientColor={textStyle?.gradientColor}
              textColor={textStyle?.textColor}
              fontSize={textStyle?.fontSize}
              maskRange={textStyle?.maskRange}
              maskOpacity={textStyle?.maskOpacity}
              backgroundBlur={textStyle?.backgroundBlur}
              variant="card"
            />
          </div>
        )}
        {"pic" === item.type && (
          <div ref={cover} className={cardClass} data-backdrop-cover={true} style={ratioStyle}>
            <div className={"".concat("XEg2vK", " ").concat(summaryClass)}>
              <MediaStatus status={status} />
              <sharedImages.p
                ref={picture}
                imageVariant={variant}
                className={"".concat("x_KeSz", " ").concat("loaded" === status ? "tEe0KH" : "")}
                src={item.coverUrl}
                loading="eager"
                decoding="async"
                retryOnError={true}
                onStatusChange={(e: string) => {
                  "loading" !== e && setStatuses((t) => updateImageStatus(t, url, e));
                }}
              />
            </div>
          </div>
        )}
        {"music" === item.type && (
          <div ref={cover} className={cardClass} data-backdrop-cover={true} style={ratioStyle}>
            <div className={summaryClass}>
              <MusicCardCover
                ref={music}
                params={fluid}
                imageUrl={(0, markupUtils.R)(item.coverUrl)}
                imageVariant={variant}
                aspectRatio={ratio}
                onStatusChange={setMusicStatus}
              />
            </div>
            {"failed" !== musicStatus && <sharedImages.p className="ZHAdQS" src={playIcon} />}
          </div>
        )}
        <span className="ncMsgE" />
      </div>
      {"music" === item.type && (
        <div className="ChNYM4">
          <p className="RzWPj9">{item.title}</p>
          <p className="lLKJJ6">{item.content.trim()}</p>
        </div>
      )}
      {"music" !== item.type && hasText && (
        <MeasureMarkup markup={item.content} emojis={emojis} width={layoutWidth} />
      )}
      <div className="YPVRGe">
        <FavoriteButton
          className="PNceWS"
          isLiked={item.isLiked}
          disabled={isPreview}
          onClick={(e: React.MouseEvent) => {
            e.stopPropagation();
            onLike(item.id);
          }}
        />
        <FavoriteSummary
          className="rHYW_9"
          users={item.likedByUsers}
          totalCount={item.likeCount}
          isFavorited={item.isLiked}
          username={username}
          variant="compact"
        />
      </div>
    </article>
  );
});
