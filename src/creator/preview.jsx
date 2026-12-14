import { toCardModel, toDetailModel } from "../posts/model";
import React from "react";
import { TextCover } from "../text/RichText";
import { ImageGallery } from "../image/ImageGallery";
import { DetailContent } from "../detail/DetailContent";
import { useChannelViewport } from "../viewport";
import { PostCard } from "../feed/PostCard";

// 小卡和详情预览直接复用频道组件。
// 两种二选一控件都用原生 radio，支持方向键和触屏。滑块只负责视觉反馈。
export function Segments({ name, label, options, value, onChange, disabled }) {
  return <div className="rc-segments" role="radiogroup" aria-label={label}>
    {options.map(([key, text, unavailable]) => <label key={key}>
      <input type="radio" name={name} checked={value === key} disabled={disabled || unavailable}
        value={key} onChange={() => onChange(key)}/>
      <span>{text}</span>
    </label>)}
  </div>;
}

// 直接嵌入原版详情的可见面板。省略外层遮罩、全局快捷键、统计和弹窗路由，
// 避免编辑器里打开第二层全屏弹窗。头像、正文、滚动条和点赞仍由原组件 DetailContent 渲染。
const noop = () => {};
function DetailPreview({ post, emojis, username, toggleLike, onBack }) {
  const detail = toDetailModel(post);
  const scroll = React.useRef(null);
  return <>
    {/* 原版详情的半透明白色面板下只铺当前作品的模糊封面，避免把列表中其他作品导出。 */}
    <div className="rc-frost" aria-hidden="true"><img src={detail.coverUrl} alt=""/></div>
    <div className="SR7U9I USUI57">
      <div className="SxRfxJ"><span className="qdtfsu">{detail.category}</span></div>
      <button className="CJRFU8" aria-label="返回小卡" onClick={onBack}><span className="Zm0vHG"/></button>
    </div>
    <div className="S780Vf">
      <div className="ShnXJJ ALw27I dbEHws">
        {detail.type === "text" ? <div className="TnIDCJ">
          <TextCover {...detail.coverParams} className="_UKZNL" variant="detail"
            markup={detail.coverMarkup} emojis={emojis} backgroundUrl={detail.coverUrl}/>
        </div> : <ImageGallery images={detail.images} fallbackUrl={detail.coverUrl}
          coverAspectRatio={detail.coverAspectRatio} initialCoverLoadStatus="loading"
          interactive={false} targetRef={noop} onCurrentImageChange={noop} onImageExposed={noop}/>}
      </div>
      <DetailContent detail={detail} emojis={emojis} username={username} isInteractive
        detailScrollRef={scroll} onToggleFavorite={toggleLike}/>
    </div>
  </>;
}

// 两种尺寸始终有可测量的排版，隐藏的是外层容器，下载时只复制里面的作品节点。
// 切换预览无需重建图片、滚动组件，下载另一种尺寸时也不打断编辑。
export function Preview({ post, emojis, username, card, panel, toggleLike, full }) {
  const [view, setView] = React.useState("card");
  const [width, setWidth] = React.useState(400);
  const expanded = view === "detail";
  // 频道转向后即使弹窗尺寸未变，也要用新视口对应的根字号重新测量。
  const viewport = useChannelViewport();
  React.useLayoutEffect(() => {
    const stage = card.current.closest(".rc-stage");
    const observer = new ResizeObserver(() => {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      // 隐藏层绝对定位，宽度包含两侧内边距。始终用当前可见视图计算缩放。
      const available = stage.querySelector('.rc-paper[aria-hidden="false"]').clientWidth - 2;
      if (available <= 0) return;
      // 竖屏的预览区随内容增高，按上限计算，避免调整缩放后反复触发布局。
      // 横屏使用左栏实际高度。扣除切换按钮、间距和内边距，给取整留出两像素。
      const style = getComputedStyle(stage);
      const height = (parseFloat(style.maxHeight) || stage.clientHeight)
        - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom) - parseFloat(style.rowGap)
        - stage.querySelector(".rc-segments").offsetHeight - 2;
      // 预留两行摘要和底栏的空间，不随每次输入改变字号。超长全文仍可在预览区滚动。
      const natural = rem * 36.875;
      const cardRatio = 1 / post.coverAspectRatio + .37;
      card.current.style.zoom = Math.min(426, available, Math.max(120, height / cardRatio)) / natural;
      panel.current.style.zoom = Math.min(available / 107.5, height / 49.875) / rem;
      setWidth(natural);
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, [post.coverAspectRatio, viewport.width, viewport.height]);

  // 只在切换视图或素材时过渡，不在输入时反复播放动画。
  React.useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const node = expanded ? panel.current : card.current;
    const motion = node.animate([
      { opacity: .65, transform: "translateY(7px) scale(.975)" },
      { opacity: 1, transform: "none" },
    ], { duration: 320, easing: "cubic-bezier(.16,1,.3,1)" });
    return () => motion.cancel();
  }, [post.coverUrl, post.author.avatar, full, expanded]);

  return <section className="rc-stage" data-view={view}>
    <Segments name="preview" label="预览形式" options={[["card", "小卡"], ["detail", "详情弹窗"]]}
      value={view} onChange={setView}/>
    <div className="rc-paper" aria-hidden={expanded}>
      <div className={"rc-card" + (full ? " rc-full" : "")} ref={card}>
        <PostCard item={toCardModel(post)} emojis={emojis} username={username} layoutWidth={width}
          onOpen={() => setView("detail")} onLike={toggleLike}/>
      </div>
    </div>
    <div className="rc-paper" aria-hidden={!expanded}>
      <div className="rc-detail upNkSQ" ref={panel}>
        <DetailPreview {...{ post, emojis, username, toggleLike }} onBack={() => setView("card")}/>
      </div>
    </div>
  </section>;
}

// 下载选择与左侧视图独立。焦点离开按钮组或按 Esc 时只收起菜单。
export function DownloadButton({ disabled, onDownload }) {
  const [open, setOpen] = React.useState(false);
  const trigger = React.useRef(null);
  return <div className="rc-download"
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
    onKeyDown={e => {
      if (open && e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        setOpen(false);
        trigger.current.focus();
      }
    }}>
    <button ref={trigger} disabled={disabled} aria-expanded={open} onClick={() => setOpen(!open)}>
      ↓ 下载 PNG <i/>
    </button>
    {open && <div className="rc-download-options" role="group" aria-label="下载格式">
      {["小卡", "详情弹窗"].map((label, i) =>
        <button key={label} onClick={() => {
          setOpen(false);
          onDownload(i ? "detail" : "card");
        }}>下载{label}</button>)}
    </div>}
  </div>;
}
