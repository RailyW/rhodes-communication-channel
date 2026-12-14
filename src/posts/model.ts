import { ChannelError } from "../vendor/http";
import { postFormat } from "../bridge/runtime";
import { markupUtils } from "../text/parse";
import { requestPosts } from "./requests";
import type { Author, Category, Cover, Post, PostPage } from "./types";

const labels = { text: "Text.", pic: "Pic.", music: "Music." };
const { tC: stripMarkup, qX: normalizeFluid } = postFormat;
const cleanText = (text: string): string => stripMarkup(text).replace(/\s+/g, " ").trim();
const authorView = ({ name, avatar }: Author) => ({ id: name, name, avatar });

/** 原版只接受六位色值与范围内的整数，保留零透明度和零模糊。 */
function color(value?: string | null) {
  return value && /^#[0-9a-f]{6}$/i.test(value) ? value : null;
}
function bounded(value: number | undefined, min: number, max: number, fallback: number): number {
  return value !== undefined && Number.isInteger(value) && value >= min && value <= max
    ? value
    : fallback;
}

/** 封面规则与原资源包共用默认色、字体边界和流体参数，避免编辑器预览与列表漂移。 */
function normalizeCover(post: Post): Cover {
  const raw = post.coverParams;
  if (post.type === "pic") return null;
  if (post.type === "music") {
    return { type: "music", fluid: normalizeFluid(raw?.type === "music" ? raw.fluid : null) };
  }
  const params = raw?.type === "text" ? raw : null;
  return {
    type: "text",
    coordinateText: params ? params.coordinateText : (post.title ?? ""),
    backgroundUrl: params ? params.backgroundUrl : (post.coverUrl ?? ""),
    gradientColor: color(params?.gradientColor) ?? postFormat.BS,
    textColor: color(params?.textColor) ?? postFormat.ud,
    fontSize: bounded(params?.fontSize, postFormat.tE, postFormat.fS, postFormat.ov),
    maskRange: bounded(params?.maskRange, postFormat.OM, postFormat.cs, postFormat.dx),
    maskOpacity: bounded(params?.maskOpacity, postFormat.eO, postFormat.wo, postFormat.$o),
    backgroundBlur: bounded(params?.backgroundBlur, postFormat.uR, postFormat.e4, postFormat.X_),
  };
}

/** 列表和编辑器共用的小卡模型。正文摘要按 Unicode 码点截取，封面保留原始换行。 */
export function toCardModel(post: Post, categories: Category[] = []) {
  const images = post.assets.filter((asset) => asset.type === "image");
  const music = post.assets.find((asset) => asset.type === "music");
  const firstImage = images[0];
  const coverMusic = post.assets.find((asset) => asset.type === "music" && asset.coverUrl);
  const title = post.title?.trim();
  const categoryNames = new Map(categories.map((category) => [category.id, category.name.trim()]));
  const categoryLabels = post.categories.flatMap((id) => categoryNames.get(id) || []);
  const imageRatio =
    firstImage?.height && firstImage.height > 0 ? firstImage.width! / firstImage.height : 1;
  return {
    id: post.id,
    type: post.type,
    isNew: post.isNew,
    title: title
      ? post.type === "text"
        ? cleanText(title)
        : title
      : cleanText(post.content) || labels[post.type],
    content: post.content,
    coverUrl:
      post.coverUrl ||
      firstImage?.url ||
      (coverMusic?.type === "music" && coverMusic.coverUrl) ||
      markupUtils.m,
    coverAspectRatio: post.coverAspectRatio > 0 ? post.coverAspectRatio : imageRatio,
    coverParams: normalizeCover(post),
    coverMarkup:
      post.type === "text" ? (title ?? "") : Array.from(cleanText(post.content)).slice(0, 16).join(""),
    author: authorView(post.author),
    authorNameColor: color(post.displayParams?.authorNameColor),
    detailAuthorNameColor: color(post.displayParams?.detailAuthorNameColor),
    likeCount: post.likedBy.length + Number(!!post.isFavorited),
    isLiked: post.isFavorited,
    category: labels[post.type],
    categoryIds: post.categories,
    categoryLabels,
    imageCount: images.length,
    musicDurationSec: music?.durationSec,
    likedByUsers: post.likedBy.map(authorView),
  };
}

/** 详情直接扩展同一张卡片，避免重复解析正文、颜色和点赞数。 */
export function toDetailModel(post: Post, categories: Category[] = []) {
  const card = toCardModel(post, categories);
  const music = post.assets.find((asset) => asset.type === "music");
  return {
    ...card,
    images: post.assets.filter((asset) => asset.type === "image").map((asset) => asset.url),
    music: music
      ? { url: music.url, name: music.name, artist: music.artist, durationSec: music.durationSec }
      : null,
    commentCount: 0,
    collectCount: Number(!!post.isFavorited),
    isCollected: post.isFavorited,
    createdAt: "",
    tags: [...card.categoryLabels],
  };
}
export type CardModel = ReturnType<typeof toCardModel>;
export type DetailModel = ReturnType<typeof toDetailModel>;

/** 区分单条动态被删除和列表游标过期，两者在页面上使用不同恢复流程。 */
export function isPostMissing(error: unknown) {
  return error instanceof ChannelError && (error.status === 404 || error.code === 404);
}
export function isListExpired(error: unknown) {
  return error instanceof ChannelError && (error.code === 1101 || error.status === 410);
}

/** 适配原分页查询，即使当前快照只有一页，也保留游标语义。 */
export async function loadPostPage(
  options: { category?: number | string; cursor?: string; limit?: number } = {},
) {
  const page: PostPage = await requestPosts("/api/posts", {
    category: options.category ?? "all",
    cursor: options.cursor ?? undefined,
    limit: options.limit ?? 20,
  });
  return {
    list: page.posts.map((post) => toDetailModel(post)),
    nextCursor: page.nextCursor,
    hasMore: page.hasMore,
  };
}
