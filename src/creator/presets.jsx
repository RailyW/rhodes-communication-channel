// 说话人独立于作品存储，删除预设不会影响已发布卡片，也无需升级旧版作品库。
const lastSpeakerKey = "ricc:last-speaker:v1";

// 所有头像与姓名都留在 IndexedDB。仅把最近选中的个人预设 ID 当作轻量偏好。
export function lastSpeaker(speakers) {
  try {
    const id = localStorage.getItem(lastSpeakerKey);
    return speakers.find(person => person.id === id);
  } catch {
    return undefined;
  }
}

function remember(id) {
  try {
    if (id) localStorage.setItem(lastSpeakerKey, id);
    else localStorage.removeItem(lastSpeakerKey);
  } catch {
    // 浏览器关闭偏好存储时，用户仍可手动选择说话人。
  }
}

// 预设只在打开编辑器、保存及删除时读写。写入以事务提交为准，失败时保留列表与输入。
function accessSpeakers(mode, operation) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("ricc-speakers", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("presets", { keyPath: "id" });
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction("presets", mode);
      const result = operation(tx.objectStore("presets"));
      tx.oncomplete = () => resolve(result.result);
      tx.onabort = () => reject(tx.error);
      db.close();
    };
  });
}

export async function readSpeakers() {
  const entries = await accessSpeakers("readonly", store => store.getAll());
  return entries.sort((a, b) => b.createdAt - a.createdAt);
}

// 新预设有独立的表单。取消裁剪、保存或关闭表单都不会改动正在创作的卡片。
function AddSpeaker({ speakers, onSaved, onCancel, upload, busy }) {
  const [name, setName] = React.useState("");
  const [avatar, setAvatar] = React.useState("");
  const [saving, setSaving] = React.useState(false);
  const [error, setError] = React.useState("");
  const ready = name.trim() && avatar && !busy && !saving;

  async function save(event) {
    event.preventDefault();
    if (!ready) return;
    const person = { id: crypto.randomUUID(), name: name.trim(), avatar, createdAt: Date.now() };
    // 同名不同头像允许并存，姓名和图片都一致时才提示重复。
    if (speakers.some(item => item.name === person.name && item.avatar === avatar)) {
      setError("这组姓名和头像已经保存过了。");
      return;
    }
    setSaving(true);
    try {
      await accessSpeakers("readwrite", store => store.add(person));
      onSaved(person);
    } catch {
      setError("预设保存失败，请检查浏览器存储权限和剩余空间。");
      setSaving(false);
    }
  }

  return <form className="rc-add-form" onSubmit={save}>
    <div className="rc-add-main">
      {avatar && <img src={avatar} alt="预设头像"/>}
      <input className="rc-input" autoFocus aria-label="预设姓名" placeholder="输入名字" required maxLength={24}
        value={name} onChange={e => { setName(e.target.value); setError(""); }}/>
      {upload(avatar ? "更换头像" : "上传头像", url => { setAvatar(url); setError(""); })}
    </div>
    {error && <div role="alert">{error}</div>}
    <div className="rc-add-actions">
      <button type="button" disabled={busy || saving} onClick={onCancel}>取消</button>
      <button type="submit" disabled={!ready}>保存</button>
    </div>
  </form>;
}

// 文字立即写入预览，只有候选列表延后过滤。输入法组合过程中不查询，也不会把首选项自动写回卡片。
export function SpeakerField({ draft, patch, authors, speakers, setSpeakers, upload, placeholder, busy }) {
  const [browse, setBrowse] = React.useState(false);
  const [adding, setAdding] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [error, setError] = React.useState("");
  const timer = React.useRef(null);
  const composing = React.useRef(false);
  React.useEffect(() => () => clearTimeout(timer.current), []);

  function clearSearch() {
    clearTimeout(timer.current);
    setQuery("");
  }
  function search(value) {
    clearSearch();
    setBrowse(false);
    const keyword = value.trim().toLowerCase();
    if (keyword && !composing.current) timer.current = setTimeout(() => setQuery(keyword), 150);
  }

  function choose({ id, avatar, name }) {
    patch({ avatar, name });
    remember(id);
    clearSearch();
    setBrowse(false);
    setAdding(false);
  }

  async function remove(person) {
    if (!window.confirm("删除「" + person.name + "」的这组头像和姓名？")) return;
    try {
      await accessSpeakers("readwrite", store => store.delete(person.id));
      if (lastSpeaker(speakers)?.id === person.id) remember(null);
      setSpeakers(list => list.filter(entry => entry.id !== person.id));
    } catch {
      setError("无法删除预设，请重试。");
    }
  }

  // 个人与默认分组共用一套候选项。快速搜索时只展示命中的组，完整列表中才提供增删。
  const matches = person => person.name.toLowerCase().includes(query);
  const personal = browse ? speakers : query ? speakers.filter(matches) : [];
  const defaults = browse ? authors : query ? authors.filter(matches) : [];
  const visible = browse || personal.length + defaults.length > 0;
  const first = personal[0] || defaults[0];

  function option(person) {
    return <button key={person.id || person.name + person.avatar}
      aria-pressed={draft.avatar === person.avatar && draft.name === person.name}
      onMouseDown={event => event.preventDefault()} onClick={() => choose(person)}>
      <img src={person.avatar} alt=""/><span>{person.name}</span>
    </button>;
  }

  return <div className="rc-author-field" onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) clearSearch();
  }}>
    <div className="rc-row">
      <strong>说话人</strong>
      <div className="rc-speaker rc-input">
        <img src={draft.avatar} alt=""/>
        <input aria-label="说话人名称" value={draft.name} placeholder="博士" maxLength={24} autoComplete="off"
          aria-controls="rc-presets" aria-expanded={visible} role="combobox" aria-autocomplete="list"
          onCompositionStart={() => { composing.current = true; clearSearch(); }}
          onCompositionEnd={e => { composing.current = false; search(e.currentTarget.value); }}
          onChange={e => { patch({ name: e.target.value }); search(e.target.value); }}
          onKeyDown={e => {
            if (e.nativeEvent.isComposing || e.keyCode === 229 || !query) return;
            if (e.key === "Enter" && first) { e.preventDefault(); choose(first); }
            if (e.key === "Escape") { e.preventDefault(); clearSearch(); }
          }}/>
      </div>
      <button className="rc-toggle" aria-expanded={browse} aria-controls="rc-presets"
        onClick={() => { clearSearch(); setBrowse(!browse); }}>预设<i/></button>
      <button className="rc-color" aria-label="切换名字颜色" title="切换深浅色名字" aria-pressed={draft.dark}
        onClick={() => patch({ dark: !draft.dark })}>Aa</button>
    </div>
    <div id="rc-presets" className="rc-fold" data-open={visible}>
      <div>
        <div className="rc-speakers">
          {(browse || personal.length > 0) && <>
            <div className="rc-preset-heading">
              <strong>我的预设</strong>
              {browse && !adding && <button onClick={() => setAdding(true)}>＋ 添加预设</button>}
            </div>
            {browse && adding && <AddSpeaker {...{ speakers, upload, busy }}
              onCancel={() => setAdding(false)} onSaved={person => {
                setSpeakers(list => [person, ...list]);
                setAdding(false);
              }}/>}
            {error && <div role="alert">{error}</div>}
            {personal.length > 0 && <div className="rc-choices rc-avatars rc-personal">
              {personal.map(person => <div className="rc-person" key={person.id}>
                {option(person)}
                {browse && <button className="rc-remove" aria-label={"删除预设 " + person.name}
                  onClick={() => remove(person)}>×</button>}
              </div>)}
            </div>}
          </>}
          {(browse || defaults.length > 0) && <>
            <strong className="rc-preset-heading">默认预设</strong>
            <div className="rc-choices rc-avatars">
              {defaults.map(option)}
              {browse && <button aria-pressed={draft.avatar === placeholder} onClick={() => patch({ avatar: placeholder })}>
                <img src={placeholder} alt=""/>默认头像</button>}
            </div>
          </>}
        </div>
      </div>
    </div>
  </div>;
}
