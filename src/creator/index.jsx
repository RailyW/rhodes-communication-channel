import { downloadCard } from "./export.js";

// 由构建入口放入频道闭包，React、PostCard、hR 与列表页共用，无需第二个 React 根节点。
const placeholder = "./assets/imgs/avatar_default.77c92a.png";
// 上传前只在预览里画一张灰底卡片。它不会出现在候选项，也不能用于发布和下载。
const emptyPicture = {
  url: "data:image/svg+xml," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900"><rect width="100%" height="100%" fill="#dde4e5"/></svg>'
  ),
  ratio: 4 / 3,
};

// 重新编码本地位图，保留透明通道，去掉拍摄信息。外部 SVG、链接和文件名均不进入动态。
async function readImage(file, limit, cover = false) {
  const image = await createImageBitmap(file);
  const scale = Math.min(1, limit / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = cover ? 1308 : Math.max(1, Math.round(image.width * scale));
  canvas.height = cover ? 899 : Math.max(1, Math.round(image.height * scale));
  const ctx = canvas.getContext("2d");
  // 文字卡片的原版 SVG 要求已渲染好的背景，居中裁剪以避免纵图被横向拉伸。
  const fit = Math.max(canvas.width / image.width, canvas.height / image.height);
  const width = image.width * fit, height = image.height * fit;
  ctx.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
  if (cover) {
    const tint = ctx.createLinearGradient(0, 0, 0, canvas.height);
    tint.addColorStop(0, "#23c7c9");
    tint.addColorStop(.32, "#23c7c9ee");
    tint.addColorStop(1, "#23c7c900");
    ctx.fillStyle = tint;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  image.close();
  return { url: canvas.toDataURL(file.type === "image/jpeg" ? "image/jpeg" : "image/png", .95),
    ratio: canvas.width / canvas.height };
}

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

// 将输入转换为频道现有字段。标签使用与频道原文相同的颜色标记，详情和缩略卡片共用正文。
function compose(draft, library) {
  const { name, avatar, type, picture = emptyPicture, text, tags, title, dark, background, liked } = draft;
  const isText = type === "text";
  const preset = background === -1
    ? { ...library.backgrounds[0], backgroundUrl: draft.customCover, renderedCover: draft.customCover }
    : library.backgrounds[background];
  const labels = tags.map(tag => "#" + tag);
  const content = [text.trim(), labels.length ? "[c=#5e5e5e]" + labels.join(" ") + "[/c]" : ""].filter(Boolean).join("\n");
  return {
    id: "creator-preview", type, content, author: { name: name.trim() || "博士", avatar },
    title: isText ? title : "", coverUrl: isText ? preset.renderedCover : picture.url,
    coverParams: isText ? { ...preset, type: "text", coordinateText: title } : null,
    coverAspectRatio: isText ? 1308 / 899 : Math.max(.58, Math.min(picture.ratio, 2.4)),
    displayParams: { authorNameColor: dark ? "#303638" : "#ffffff" },
    assets: isText ? [] : [{ type: "image", url: picture.url }],
    likedBy: [], categories: [], isFavorited: liked, isNew: false,
  };
}

// 用同一个 PostCard 画预览和导出源；容器变化后重新计算原版图像规格和正文行数。
function Preview({ post, emojis, username, card, toggleLike, full }) {
  const [width, setWidth] = React.useState(400);
  React.useLayoutEffect(() => {
    // 频道在窄屏上会压缩根字号。整张预览等比放大，避免单独改动原组件字号。
    const node = card.current;
    const observer = new ResizeObserver(() => {
      const natural = parseFloat(getComputedStyle(document.documentElement).fontSize) * 36.875;
      const available = Math.min(426, node.parentElement.clientWidth - 2);
      if (available > 0) {
        node.style.zoom = Math.min(available / natural, 3);
        setWidth(natural);
      }
    });
    observer.observe(node.parentElement);
    observer.observe(document.documentElement);
    return () => observer.disconnect();
  }, []);
  // 预览在换封面、选头像与展开正文时轻轻落位。逐字输入时保持静止，导出克隆不带动画。
  React.useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const motion = card.current.animate([
      { opacity: .72, transform: "translateY(7px) scale(.985)" },
      { opacity: 1, transform: "none" },
    ], { duration: 320, easing: "cubic-bezier(.16,1,.3,1)" });
    return () => motion.cancel();
  }, [post.coverUrl, post.author.avatar, full]);
  return <div className={"rc-card" + (full ? " rc-full" : "")} ref={card}>
    <PostCard item={hR(post)} emojis={emojis} username={username}
      layoutWidth={width} onOpen={() => {}} onLike={toggleLike}/>
  </div>;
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

// 表单数据只留在当前页面。列表和详情仍只接收原版字段，不把编辑状态传给频道接口。
const works = new Map();
const editRequest = new EventTarget();
export function EditButton({ item }) {
  if (!works.has(item.id)) return null;
  return <button className="rc-edit" onClick={() => editRequest.dispatchEvent(
    new CustomEvent("edit", { detail: item })
  )}>编辑 / 下载</button>;
}

// 关闭面板保留未提交的草稿，加入频道后恢复空白表单。卸载页面即释放所有本地图片。
export function Editor({ disabled, emojis, username, onCreated }) {
  const modal = React.useRef(null);
  const card = React.useRef(null);
  const input = React.useRef(null);
  const [editing, setEditing] = React.useState(null);
  const newDraft = React.useRef(null);
  const [library, setLibrary] = React.useState(null);
  const [draft, setDraft] = React.useState(null);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState("");
  const [showPresets, setShowPresets] = React.useState(false);
  const [showEmoji, setShowEmoji] = React.useState(false);
  const [full, setFull] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const patch = values => setDraft(prev => ({ ...prev, ...values }));
  const post = draft && compose(draft, library);

  function reset(data) {
    setDraft({ name: data.authors[0]?.name || "博士", avatar: data.authors[0]?.avatar || placeholder,
      text: "", tags: [], tagInput: "", title: "Rhodes Island", type: data.backgrounds.length ? "text" : "pic",
      background: 0, dark: !data.backgrounds.length, liked: false });
    setShowEmoji(false);
    setFull(false);
    setError("");
  }

  // 编辑已添加的作品时暂存未发布的输入；关闭后仍可从创建入口继续写。
  React.useEffect(() => {
    function edit({ detail: item }) {
      if (disabled || open) return;
      newDraft.current = draft;
      setEditing(item.id);
      setDraft({ ...works.get(item.id), liked: item.isLiked });
      setShowEmoji(false);
      setFull(false);
      start(true);
    }
    editRequest.addEventListener("edit", edit);
    return () => editRequest.removeEventListener("edit", edit);
  }, [disabled, open, draft, library]);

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
    setShowPresets(false);
    setShowEmoji(false);
    setOpen(false);
    if (editing) {
      setEditing(null);
      if (newDraft.current) setDraft(newDraft.current);
      else reset(library);
      newDraft.current = null;
    }
  }

  async function start(reopen = false) {
    setOpen(true);
    setError("");
    modal.current.showModal();
    if (library) return;
    try {
      const data = await loadLibrary();
      setLibrary(data);
      if (!reopen) reset(data);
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

  async function pick(event, avatar = false) {
    const file = event.target.files[0];
    if (!file) return;
    event.target.value = "";
    setBusy(true);
    setError("");
    try {
      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) throw Error("格式");
      const image = await readImage(file, avatar ? 512 : 2560, !avatar && draft.type === "text");
      if (avatar) patch({ avatar: image.url, customAvatar: image.url });
      else if (draft.type === "text") patch({ customCover: image.url, background: -1 });
      else patch({ picture: image, dark: false });
    } catch {
      setError("图片无法读取，请选择 PNG、JPEG 或 WebP 文件。");
    } finally { setBusy(false); }
  }

  // 导出和加入仅在本地进行，任何失败都保留输入，便于继续编辑。
  async function finish(save) {
    setBusy(true);
    setError("");
    try {
      if (save) {
        await downloadCard(card.current, post.author.name);
      } else {
        const id = editing || "local-" + crypto.randomUUID();
        works.set(id, draft);
        await window.channel.saveLocal({ ...post, id });
        await onCreated();
        await dismiss();
        if (!editing) reset(library);
      }
    } catch (err) {
      console.error("本地创作失败", err.name);
      setError(save ? "导出失败，请确认图片已加载后重试。" : "添加失败，请重试。");
    } finally { setBusy(false); }
  }

  // 头像与文字背景允许替换，图片封面只有一个本地文件入口。
  const upload = (avatar, label) => <label className="rc-upload">
    <span>＋ {label}</span>
    <input aria-label={avatar ? "上传头像" : "上传图片"} type="file" accept="image/png,image/jpeg,image/webp"
      disabled={busy} onChange={event => pick(event, avatar)}/>
  </label>;
  const needsImage = draft?.type === "pic" && !draft.picture;

  return <>
    <button className="rc-launch" disabled={disabled} onClick={() => start()}>
      <span aria-hidden="true">＋</span>创建动态
    </button>
    {a3.createPortal(
      <dialog className="rc-dialog" ref={modal} aria-labelledby="rc-title"
        onClose={close} onCancel={e => { e.preventDefault(); if (!busy) dismiss(); }}>
        <header>
          <span className="rc-symbol">＋</span><strong id="rc-title">{editing ? "编辑动态" : "创建动态"}</strong>
          <span className="rc-en">New post.</span>
          <button className="rc-close" disabled={busy} aria-label="关闭" onClick={dismiss}>×</button>
        </header>
        {open && draft ? <div className="rc-layout">
          <section className="rc-stage">
            <div className="rc-paper">
              <Preview {...{ post, emojis, username, full, card }} toggleLike={() => patch({ liked: !draft.liked })}/>
            </div>
          </section>
          <section className="rc-panel">
            <div className="rc-fields">
              {/* 直接修改署名不会影响头像，只有明确选择预设才同时替换两项。 */}
              <div className="rc-row">
                <strong>说话人</strong>
                <div className="rc-speaker rc-input">
                  <img src={draft.avatar} alt=""/>
                  <input aria-label="说话人名称" value={draft.name} placeholder="博士" maxLength={24}
                    onChange={e => patch({ name: e.target.value })}/>
                </div>
                <button className="rc-toggle" aria-expanded={showPresets} aria-controls="rc-presets"
                  onClick={() => setShowPresets(!showPresets)}>预设<i/></button>
                <button className="rc-color" aria-label="切换名字颜色" title="切换深浅色名字" aria-pressed={draft.dark}
                  onClick={() => patch({ dark: !draft.dark })}>Aa</button>
              </div>
              <div id="rc-presets" className="rc-fold" data-open={showPresets}>
                <div>
                  <div className="rc-choices rc-avatars">
                    {library.authors.map(({ name, avatar }) =>
                      <button key={name+avatar} aria-pressed={draft.avatar === avatar && draft.name === name}
                        onClick={() => {
                          patch({ avatar, name });
                          setShowPresets(false);
                        }}><img src={avatar} alt=""/><span>{name}</span></button>)}
                    <button aria-pressed={draft.avatar === placeholder} onClick={() => patch({ avatar: placeholder })}>
                      <img src={placeholder} alt=""/>默认头像</button>
                    {draft.customAvatar && <button aria-pressed={draft.avatar === draft.customAvatar}
                      onClick={() => patch({ avatar: draft.customAvatar })}><img src={draft.customAvatar} alt=""/>我的头像</button>}
                    {upload(true, "自选头像")}
                  </div>
                </div>
              </div>

              {/* 切换时仅替换配置区，文字标题、背景和上传的原图各自保留。 */}
              <div className="rc-row rc-section">
                <strong>封面</strong>
                <div className="rc-select">
                  <select aria-label="封面类型" value={draft.type} disabled={busy}
                    onChange={e => {
                      const type = e.target.value;
                      patch({ type, dark: type === "pic" && !draft.picture });
                    }}>
                    <option value="text" disabled={!library.backgrounds.length}>文字封面</option>
                    <option value="pic">图片封面</option>
                  </select><i/>
                </div>
              </div>
              <div className="rc-cover" key={draft.type}>
                {draft.type === "text" ? <>
                  <textarea rows="2" className="rc-input" aria-label="封面标题" maxLength={72}
                    placeholder="输入封面文字" value={draft.title} onChange={e => patch({ title: e.target.value })}/>
                  <div className="rc-choices rc-pics">
                    {library.backgrounds.map((b, i) =>
                      <button key={i} aria-label={"频道封面 " + (i+1)} aria-pressed={draft.background === i}
                        onClick={() => patch({ background: i })}><img src={b.renderedCover} alt=""/></button>)}
                    {draft.customCover && <button aria-label="我的封面" aria-pressed={draft.background === -1}
                      onClick={() => patch({ background: -1 })}><img src={draft.customCover} alt=""/></button>}
                    {upload(false, "自选背景")}
                  </div>
                </> : <div className="rc-picture">
                  {draft.picture && <img src={draft.picture.url} alt="当前图片封面"/>}
                  {upload(false, draft.picture ? "更换图片" : "上传图片")}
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
              <button disabled={busy || needsImage} onClick={() => finish(true)}>↓ 下载 PNG</button>
              <button disabled={busy || needsImage} onClick={() => finish(false)}>{busy ? "处理中…" : editing ? "保存修改" : "加入本地频道"}</button>
            </footer>
          </section>
        </div> : <p className="rc-wait">{error || "正在读取频道素材…"}</p>}
      </dialog>, document.body)}
  </>;
}
