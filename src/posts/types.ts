/** 同源快照和本地作品共用同一组字段。ID 始终按字符串保存，分类 ID 沿用接口数字。 */
export interface Author {
  name: string;
  avatar: string;
}
export interface Category {
  id: number;
  name: string;
}
export type Emojis = Record<string, string>;
export interface ImageAsset {
  type: "image";
  url: string;
  width?: number;
  height?: number;
}
export interface MusicAsset {
  type: "music";
  url: string;
  name: string;
  artist?: string;
  durationSec?: number;
  coverUrl?: string;
}
export interface TextStyle {
  backgroundUrl: string;
  gradientColor?: string;
  textColor?: string;
  fontSize?: number;
  maskRange?: number;
  maskOpacity?: number;
  backgroundBlur?: number;
}
export interface FluidParams {
  scale?: number;
  yStretch?: number;
  warp?: number;
  edgePos?: number;
  edgeWidth?: number;
  speed?: number;
  windSpeed?: number;
  colorOverrides?: Record<string, string>;
}
export type Cover =
  ({ type: "text"; coordinateText: string } & TextStyle) | { type: "music"; fluid: FluidParams } | null;

/** 来自 /data/posts.json 的帖子。发布时间仅供本地混排，不展示。 */
export interface Post {
  id: string;
  type: "text" | "pic" | "music";
  title?: string | null;
  content: string;
  coverUrl: string;
  coverAspectRatio: number;
  coverParams: Cover;
  author: Author;
  displayParams?: { authorNameColor?: string | null; detailAuthorNameColor?: string | null };
  assets: (ImageAsset | MusicAsset)[];
  categories: number[];
  likedBy: Author[];
  isFavorited: boolean;
  isNew: boolean;
  publishedAt?: number;
}
export interface PostPage {
  posts: Post[];
  nextCursor: string | null;
  hasMore: boolean;
}

/** 图片是设备上的 data URL，写入 IndexedDB 后仍能编辑原始草稿。 */
export interface Draft extends Author {
  type: "text" | "pic";
  title: string;
  text: string;
  tags: string[];
  tagInput: string;
  picture?: { url: string; ratio: number };
  dark: boolean;
  background?: TextStyle & { renderedCover: string };
  useCustomCover?: boolean;
  customCover?: string;
  customAvatar?: string;
  liked?: boolean;
}
export interface Work {
  id: string;
  beforeId: string | null;
  publishedAt: number;
  draft: Draft;
}
