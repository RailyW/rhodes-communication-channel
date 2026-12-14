// 只在裁剪弹窗存活期间引用原文件。草稿接收重新编码的裁剪结果，不保留原图和拍摄信息。
const names = { avatar: "头像", background: "文字背景", picture: "图片封面" };
const center = { x: .5, y: .5 };
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

// 用原图像素描述取景区域，避免移动端工具栏伸缩或屏幕像素密度影响最终图片。
function cropArea(image, ratio, zoom = 1, point = center) {
  const width = Math.min(image.naturalWidth, image.naturalHeight * ratio) / zoom;
  const height = width / ratio;
  return {
    width, height, zoom,
    x: clamp(point.x * image.naturalWidth - width / 2, 0, image.naturalWidth - width),
    y: clamp(point.y * image.naturalHeight - height / 2, 0, image.naturalHeight - height),
  };
}

// 新旧手势中心都以取景框宽高为单位。让手指下的同一原图像素随拖动和捏合移动。
function moveArea(image, area, zoom, from, to) {
  zoom = clamp(zoom, 1, 5);
  const width = area.width * area.zoom / zoom;
  const height = area.height * area.zoom / zoom;
  return {
    width, height, zoom,
    x: clamp(area.x + from.x * area.width - to.x * width, 0, image.naturalWidth - width),
    y: clamp(area.y + from.y * area.height - to.y * height, 0, image.naturalHeight - height),
  };
}

// 文字背景保留原有的 SVG 尺寸与青色渐变。头像按正方形保存，由频道组件显示圆角。
function renderCrop({ image, kind, type }, area) {
  const canvas = document.createElement("canvas");
  const limit = kind === "avatar" ? 512 : 2560;
  const scale = Math.min(1, limit / Math.max(area.width, area.height));
  canvas.width = kind === "background" ? 1308 : Math.max(1, Math.round(area.width * scale));
  canvas.height = kind === "background" ? 899 : Math.max(1, Math.round(area.height * scale));
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(image, area.x, area.y, area.width, area.height, 0, 0, canvas.width, canvas.height);
  if (kind === "background") {
    const tint = ctx.createLinearGradient(0, 0, 0, canvas.height);
    tint.addColorStop(0, "#23c7c9");
    tint.addColorStop(.32, "#23c7c9ee");
    tint.addColorStop(1, "#23c7c900");
    ctx.fillStyle = tint;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  return { url: canvas.toDataURL(type === "image/jpeg" ? type : "image/png", .95),
    ratio: canvas.width / canvas.height };
}

// HTMLImageElement 负责解码和相机方向校正，预览与导出始终使用同一图像坐标系。
export async function openImage(file, kind) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) throw Error("不支持的格式");
  const image = new Image();
  image.src = URL.createObjectURL(file);
  try {
    await image.decode();
    return { image, kind, type: file.type };
  } catch (error) {
    URL.revokeObjectURL(image.src);
    throw error;
  }
}

// 裁剪器作为独立的原生弹窗打开。取消操作只关闭这一层，保留编辑器中的输入和滚动位置。
export function CropDialog({ source, onApply, onCancel }) {
  const { image, kind } = source;
  const dialog = React.useRef(null);
  const frame = React.useRef(null);
  const pointers = React.useRef(new Map());
  const original = image.naturalWidth / image.naturalHeight;
  const ratios = { "原图": original, "1:1": 1, "3:4": 3/4, "4:3": 4/3, "16:9": 16/9 };
  const [format, setFormat] = React.useState("原图");
  const ratio = kind === "avatar" ? 1 : kind === "background" ? 1308/899 : ratios[format];
  const [area, setArea] = React.useState(() => cropArea(image, ratio));
  const [error, setError] = React.useState("");

  React.useLayoutEffect(() => {
    const modal = dialog.current;
    modal.showModal();
    return () => {
      modal.close();
      URL.revokeObjectURL(image.src);
    };
  }, [image]);

  // 滚轮缩放以鼠标所在位置为锚点。使用非被动监听，不把滚轮交给底下的表单。
  React.useEffect(() => {
    const element = frame.current;
    function wheel(event) {
      event.preventDefault();
      const rect = element.getBoundingClientRect();
      const focus = { x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height };
      setArea(old => moveArea(image, old, old.zoom * Math.exp(-event.deltaY * .002), focus, focus));
    }
    element.addEventListener("wheel", wheel, { passive: false });
    return () => element.removeEventListener("wheel", wheel);
  }, [image]);

  // 捕获指针后即使拖出边界也能继续移动。双指捏合时同时跟随两指中点。
  function gesture(rect) {
    const [a, b = a] = pointers.current.values();
    return {
      x: ((a.x + b.x) / 2 - rect.left) / rect.width,
      y: ((a.y + b.y) / 2 - rect.top) / rect.height,
      distance: Math.hypot(a.x - b.x, a.y - b.y),
    };
  }

  function start(event) {
    if (event.button !== 0 || pointers.current.size >= 2) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
  }

  function move(event) {
    if (!pointers.current.has(event.pointerId)) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const from = gesture(rect);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const to = gesture(rect);
    const factor = from.distance ? to.distance / from.distance : 1;
    setArea(old => moveArea(image, old, old.zoom * factor, from, to));
  }

  // 键盘可微调取景。滑杆始终围绕当前画面中心放大和缩小。
  function keyDown(event) {
    const shifts = { ArrowLeft: [-.025, 0], ArrowRight: [.025, 0], ArrowUp: [0, -.025], ArrowDown: [0, .025] };
    const delta = shifts[event.key];
    if (!delta) return;
    event.preventDefault();
    setArea(old => moveArea(image, old, old.zoom, center, { x: .5 + delta[0], y: .5 + delta[1] }));
  }

  function apply() {
    try {
      onApply(renderCrop(source, area));
    } catch {
      setError("裁剪失败，请尝试尺寸较小的图片。");
    }
  }

  return <dialog className="rc-crop" ref={dialog} aria-labelledby="rc-crop-title"
    onCancel={event => { event.preventDefault(); onCancel(); }}>
    <div className="rc-crop-heading">
      <strong id="rc-crop-title">裁剪{names[kind]}</strong>
      <button onClick={() => setArea(cropArea(image, ratio))}>重置</button>
    </div>
    <div className="rc-crop-stage">
      <div ref={frame} className="rc-crop-frame" data-kind={kind} tabIndex={0}
        aria-label="拖动图片或用方向键微调" style={{ "--ratio": ratio }}
        onPointerDown={start} onPointerMove={move} onLostPointerCapture={e => pointers.current.delete(e.pointerId)}
        onKeyDown={keyDown}>
        <img src={image.src} alt="" draggable={false} style={{
          width: image.naturalWidth / area.width * 100 + "%",
          height: image.naturalHeight / area.height * 100 + "%",
          left: -area.x / area.width * 100 + "%",
          top: -area.y / area.height * 100 + "%",
        }}/>
      </div>
    </div>
    {kind === "picture" && <div className="rc-ratios" role="group" aria-label="裁剪比例">
      {Object.entries(ratios).map(([label, value]) =>
        <button key={label} aria-pressed={format === label} onClick={() => {
          setFormat(label);
          setArea(cropArea(image, value));
        }}>{label}</button>)}
    </div>}
    <div className="rc-zoom">
      <label htmlFor="rc-scale">缩放</label>
      <input id="rc-scale" type="range" min="1" max="5" step=".01" value={area.zoom}
        onChange={e => setArea(moveArea(image, area, Number(e.target.value), center, center))}/>
      <output>{Math.round(area.zoom * 100)}%</output>
    </div>
    {error && <div role="alert">{error}</div>}
    <div className="rc-crop-actions">
      <button onClick={onCancel}>取消</button>
      <button onClick={apply}>确认裁剪</button>
    </div>
  </dialog>;
}
