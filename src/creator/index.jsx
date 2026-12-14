import { CropDialog, openImage } from "./crop.jsx";
import { SpeakerField, readSpeakers, lastSpeaker } from "./presets.jsx";
import { Preview, Segments, DownloadButton } from "./preview.jsx";
import { downloadCard } from "./export.js";

// 由构建入口放入频道闭包，React、PostCard、hR 与列表页共用，无需第二个 React 根节点。
const placeholder = "./assets/imgs/avatar_default.77c92a.png";

// 仅取说话人预设与文字背景。图片封面只接受用户在当前设备选取的文件。
async function loadLibrary() {
  const [authors, backgrounds] = await Promise.all(
    ["authors", "backgrounds"].map(async name => {
      const response = await fetch("./data/" + name + ".json");
      if (!response.ok) throw Error("素材读取失败");
      return response.json();
    })
  );
  return { authors: authors.flatMap(a => a.avatars.map(avatar => ({ name: a.name, avatar }))),
    backgrounds: backgrounds.filter(b => b.renderedCover) };
}

// 标签输入框与已确认标签分开存储，关闭后重开面板也能继续未完成的输入。
function Tags({ draft, patch }) {
  const { tags, tagInput } = draft;
  function confirm() {
    // 允许粘贴多个 #话题，去掉重复项并保留输入顺序。
    const added = tagInput.split(/[\s#，,]+/).filter(Boolean);
    patch({ tags: [...new Set([...tags, ...added])], tagInput: "" });
  }

  function keyDown(event) {
    // 拼音输入法使用回车上屏时不要提前提交，部分浏览器在组合结束时只报告 229。
    if (event.nativeEvent.isComposing || event.keyCode === 229) return;
    if (event.key === "Enter") {
      event.preventDefault();
      confirm();
    } else if (event.key === "Backspace" && !tagInput && tags.length) {
      patch({ tags: tags.slice(0, -1) });
    }
  }

  return <div className="rc-tags rc-input">
    {tags.map(tag => <button key={tag} aria-label={"删除标签 " + tag}
      onClick={() => patch({ tags: tags.filter(item => item !== tag) })}>
      <span>#{tag}</span><span aria-hidden="true">×</span>
    </button>)}
    <input aria-label="标签" placeholder="输入标签后回车" enterKeyHint="done" value={tagInput}
      onChange={e => patch({ tagInput: e.target.value })} onKeyDown={keyDown}
      onBlur={() => { if (tagInput) confirm(); }}/>
  </div>;
}

// 以主指针区分触屏设备与电脑，独立于频道选择的方向。浏览器切换设备模拟时同步更新。
const touchDevice = matchMedia("(pointer: coarse)");
function observeDevice(update) {
  touchDevice.addEventListener("change", update);
  return () => touchDevice.removeEventListener("change", update);
}
function useCreatorLayout() {
  const touch = React.useSyncExternalStore(observeDevice, () => touchDevice.matches);
  const { landscape } = React.useContext(gH);
  return { touch, hidden: touch && landscape };
}

// 仅为本机作品挂载悬停编辑入口，排序时间不参与卡片渲染。
const editRequest = new EventTarget();
export function EditButton({ item }) {
  const { hidden } = useCreatorLayout();
  if (hidden || !window.channel.work(item.id)) return null;
  return <button className="rc-edit" onClick={() => editRequest.dispatchEvent(
    new CustomEvent("edit", { detail: item })
  )}>编辑 / 下载</button>;
}

// 固定在频道的右下角，跟随原版视口旋转。图标与无障碍名称都指向下一次操作。
function OrientationButton({ disabled }) {
  const { landscape, toggleOrientation } = React.useContext(gH);
  const label = landscape ? "切换竖屏" : "切换横屏";
  return <button className="rc-orientation" disabled={disabled} onClick={toggleOrientation}
    aria-label={label} title={label} data-landscape={landscape}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="7" width="16" height="10" rx="2.2"/>
      <path d="M17 11v2"/>
      <path stroke="#079f9b" d="M4 4a11 11 0 0 1 13.5-1M17.5 1v2.5H15M20 20a11 11 0 0 1-13.5 1M6.5 23v-2.5H9"/>
    </svg>
  </button>;
}

// 未发布的草稿只在当前页保留，已发布的作品从本机 IndexedDB 恢复。
export function Editor({ disabled, emojis, username, onCreated }) {
  const { touch, hidden } = useCreatorLayout();
  const modal = React.useRef(null);
  const [crop, setCrop] = React.useState(null);
  const [speakers, setSpeakers] = React.useState([]);
  const card = React.useRef(null);
  const panel = React.useRef(null);
  const input = React.useRef(null);
  const [editing, setEditing] = React.useState(null);
  const newDraft = React.useRef(null);
  const [library, setLibrary] = React.useState(null);
  const [draft, setDraft] = React.useState(null);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState("");
  const [showEmoji, setShowEmoji] = React.useState(false);
  const [full, setFull] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const patch = values => setDraft(prev => ({ ...prev, ...values }));
  const post = draft && window.channel.composeLocal(draft);

  // 新建时恢复上次使用的个人预设。编辑旧作品始终使用作品里自己的头像与姓名。
  function reset(data, personal = speakers) {
    const author = lastSpeaker(personal) || data.authors[0];
    setDraft({ name: author?.name || "博士", avatar: author?.avatar || placeholder,
      text: "", tags: [], tagInput: "", title: "Rhodes Island", type: data.backgrounds.length ? "text" : "pic",
      background: data.backgrounds[0], dark: !data.backgrounds.length, liked: false });
    setShowEmoji(false);
    setFull(false);
    setError("");
  }

  // 编辑已添加的作品时暂存未发布的输入；关闭后仍可从创建入口继续写。
  React.useEffect(() => {
    function edit({ detail: item }) {
      if (hidden || disabled || open) return;
      newDraft.current = draft;
      setEditing(item.id);
      setDraft({ ...window.channel.work(item.id).draft, liked: item.isLiked });
      setShowEmoji(false);
      setFull(false);
      start(true);
    }
    editRequest.addEventListener("edit", edit);
    return () => editRequest.removeEventListener("edit", edit);
  }, [hidden, disabled, open, draft, library, speakers]);

  // 桌面调试中切到触屏横屏时一并关闭弹窗，继续保留新建草稿。
  React.useEffect(() => {
    if (hidden && open) modal.current.close();
  }, [hidden, open]);

  // 保留预览到退场结束，避免原生对话框关闭时短暂露出空白面板。
  async function dismiss() {
    const dialog = modal.current;
    if (dialog.inert) return;
    dialog.inert = true;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      await dialog.animate([
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "translateY(12px) scale(.98)" },
      ], { duration: 160, easing: "ease-in" }).finished;
    }
    dialog.close();
    dialog.inert = false;
  }

  function close() {
    setCrop(null);
    setShowEmoji(false);
    setOpen(false);
    if (editing) {
      setEditing(null);
      if (newDraft.current) setDraft(newDraft.current);
      else if (library) reset(library);
      else setDraft(null);
      newDraft.current = null;
    }
  }

  async function start(reopen = false) {
    setOpen(true);
    setError("");
    modal.current.showModal();
    if (library) {
      if (!reopen && !draft) reset(library);
      return;
    }
    try {
      // 个人存储不可用时仍允许使用频道自带素材。
      const [data, personal] = await Promise.all([loadLibrary(), readSpeakers().catch(() => [])]);
      setSpeakers(personal);
      setLibrary(data);
      if (!reopen) reset(data, personal);
    } catch {
      setError("素材加载失败，请关闭后重新打开。");
    }
  }

  // 使用光标选区替换内容，连续点选表情时继续在原位置输入。
  function insert(code) {
    const { selectionStart: a, selectionEnd: b } = input.current;
    const token = ":" + code + ":";
    patch({ text: draft.text.slice(0, a) + token + draft.text.slice(b) });
    requestAnimationFrame(() => {
      input.current?.focus({ preventScroll: true });
      input.current?.setSelectionRange(a + token.length, a + token.length);
    });
  }

  async function pick(event, onAvatar) {
    const file = event.target.files[0];
    if (!file) return;
    event.target.value = "";
    setBusy(true);
    setError("");
    try {
      const kind = onAvatar ? "avatar" : draft.type === "text" ? "background" : "picture";
      setCrop({ ...await openImage(file, kind), onAvatar });
    } catch {
      setError("图片无法读取，请选择 PNG、JPEG 或 WebP 文件。");
    } finally { setBusy(false); }
  }

  // 仅在确认裁剪时替换对应字段。取消不会覆盖草稿中的旧图片。
  function applyCrop(image) {
    if (crop.kind === "avatar") crop.onAvatar(image.url);
    else if (crop.kind === "background") patch({ customCover: image.url, useCustomCover: true });
    else patch({ picture: image, dark: false });
    setCrop(null);
  }

  // 导出和加入仅在本地进行，任何失败都保留输入，便于继续编辑。
  async function finish(format) {
    setBusy(true);
    setError("");
    try {
      if (format) {
        const node = format === "detail" ? panel.current : card.current;
        await downloadCard(node, post.author.name, format);
      } else {
        const id = editing || "local-" + crypto.randomUUID();
        await window.channel.saveLocal(id, draft);
        await onCreated(Boolean(editing));
        await dismiss();
        if (!editing) reset(library);
      }
    } catch (err) {
      console.error("本地创作失败", err.name);
      setError(format ? "导出失败，请确认图片已加载后重试。" : "未能保存到本机，请检查浏览器存储权限和剩余空间。");
    } finally { setBusy(false); }
  }

  // 头像与文字背景允许替换，图片封面只有一个本地文件入口。
  const upload = (label, onAvatar) => <label className="rc-upload">
    <span>＋ {label}</span>
    <input aria-label={onAvatar ? "上传头像" : "上传图片"} type="file" accept="image/png,image/jpeg,image/webp"
      disabled={busy} onChange={event => pick(event, onAvatar)}/>
  </label>;
  const needsImage = draft?.type === "pic" && !draft.picture;

  return <>
    <OrientationButton disabled={disabled}/>
    {!hidden && <button className="rc-launch" disabled={disabled} onClick={() => start()}>
      <span aria-hidden="true">＋</span>创建动态
    </button>}
    {crop && a3.createPortal(<CropDialog source={crop} onApply={applyCrop} onCancel={() => setCrop(null)}/>, document.body)}
    {a3.createPortal(
      <dialog className="rc-dialog" data-layout={touch ? "stack" : "split"} ref={modal} aria-labelledby="rc-title"
        onClose={close} onCancel={e => { e.preventDefault(); if (!busy) dismiss(); }}>
        <header>
          <span className="rc-symbol">＋</span><strong id="rc-title">{editing ? "编辑动态" : "创建动态"}</strong>
          <span className="rc-en">New post.</span>
          <button className="rc-close" disabled={busy} aria-label="关闭" onClick={dismiss}>×</button>
        </header>
        {open && draft && library ? <div className="rc-layout">
          <Preview {...{ post, emojis, username, full, card, panel }} toggleLike={() => patch({ liked: !draft.liked })}/>
          <section className="rc-panel">
            <div className="rc-fields">
              <SpeakerField {...{draft, patch, speakers, setSpeakers, upload, placeholder, busy}}
                authors={library.authors}/>

              {/* 切换时仅替换配置区，文字标题、背景和上传的原图各自保留。 */}
              <div className="rc-row rc-section">
                <strong>封面</strong>
                <Segments name="cover" label="封面类型" value={draft.type} disabled={busy}
                  options={[["text", "文字封面", !library.backgrounds.length], ["pic", "图片封面"]]}
                  onChange={type => patch({ type, dark: type === "pic" && !draft.picture })}/>
              </div>
              <div className="rc-cover" key={draft.type}>
                {draft.type === "text" ? <>
                  <textarea rows="2" className="rc-input" aria-label="封面标题" maxLength={72}
                    placeholder="输入封面文字" value={draft.title} onChange={e => patch({ title: e.target.value })}/>
                  <div className="rc-choices rc-pics">
                    {library.backgrounds.map((b, i) =>
                      <button key={i} aria-label={"频道封面 " + (i+1)} aria-pressed={!draft.useCustomCover && draft.background?.renderedCover === b.renderedCover}
                        onClick={() => patch({ background: b, useCustomCover: false })}><img src={b.renderedCover} alt=""/></button>)}
                    {draft.customCover && <button aria-label="我的封面" aria-pressed={Boolean(draft.useCustomCover)}
                      onClick={() => patch({ useCustomCover: true })}><img src={draft.customCover} alt=""/></button>}
                    {upload("自选背景")}
                  </div>
                </> : <div className="rc-picture">
                  {draft.picture && <img src={draft.picture.url} alt="当前图片封面"/>}
                  {upload(draft.picture ? "更换图片" : "上传图片")}
                </div>}
              </div>

              <div className="rc-row rc-section"><strong>正文</strong>
                <label className="rc-full-toggle">显示全文
                  <input type="checkbox" checked={full} onChange={e => setFull(e.target.checked)}/>
                </label>
                <button className="rc-toggle" aria-expanded={showEmoji} aria-controls="rc-emojis"
                  onClick={() => setShowEmoji(!showEmoji)}>表情<i/></button>
              </div>
              <textarea rows="3" className="rc-input rc-body" ref={input} aria-label="正文" placeholder="分享今天的罗德岛见闻…"
                value={draft.text} onChange={e => patch({ text: e.target.value })}/>
              <div id="rc-emojis" className="rc-fold" data-open={showEmoji}>
                <div>
                  <div className="rc-choices rc-emojis">
                    {Object.entries(emojis).map(([code, url]) =>
                      <button key={code} title={code} aria-label={code} onClick={() => insert(code)}>
                        <img loading="lazy" src={url} alt=""/></button>)}
                  </div>
                </div>
              </div>
              <div className="rc-row rc-tag-row"><strong>标签</strong><Tags draft={draft} patch={patch}/></div>
            </div>
            {error && <div role="alert">{error}</div>}
            <footer>
              <DownloadButton disabled={busy || needsImage} onDownload={finish}/>
              <button disabled={busy || needsImage} onClick={() => finish()}>{busy ? "处理中…" : editing ? "保存修改" : "加入本地频道"}</button>
            </footer>
          </section>
        </div> : <p className="rc-wait">{error || "正在读取频道素材…"}</p>}
      </dialog>, document.body)}
  </>;
}
