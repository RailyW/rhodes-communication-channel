import { channel } from "../channel";

// 仅为本机作品挂载悬停编辑入口，排序时间不参与卡片渲染。
export const editRequest = new EventTarget();
export function EditButton({ item }) {
  if (!channel.work(item.id)) return null;
  return <button className="rc-edit" onClick={() => editRequest.dispatchEvent(
    new CustomEvent("edit", { detail: item })
  )}>编辑 / 下载</button>;
}
