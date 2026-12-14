import "./channel";
import { translations } from "./i18n";
import { frameUtils, hostBridge } from "./bridge/runtime";
import { captureException } from "./vendor/diagnostics";
import { queryClient } from "./vendor/client";
import { postKeys } from "./posts/queries";
import * as ReactDOM from "react-dom/client";
import { startupDeadline } from "./vendor/http";
import React from "react";
import { startupController } from "./startup/controller";
import { QueryProvider } from "./vendor/query-context";
import { CapabilityProvider } from "./startup/capabilities";
import { StoreProvider } from "./providers";
import { FluidProvider } from "./music/FluidCover";
import { PlaybackProvider } from "./music/PlaybackProvider";
import { ChannelPage } from "./ChannelPage";

import type { DetailModel } from "./posts/model";

// 保留原版字体加载顺序，拉丁字体由浏览器直接加载，其他语言走宿主封装。
const fonts = {
  "zh-cn": ["SourceHanSansCN-Medium", "SourceHanSansCN-Bold"],
  "zh-tw": ["SourceHanSansTC-Medium", "SourceHanSansTC-Bold"],
  "ja-jp": ["SourceHanSansJP-Medium", "SourceHanSansJP-Bold"],
  "ko-kr": ["NotoSansCJKkr-Medium", "NotoSansCJKkr-Bold"],
  "en-us": ["SourceCodePro-Medium"],
};

async function initializeFonts() {
  const requested = new URLSearchParams(location.search).get("lang");
  const language =
    requested && Object.hasOwn(fonts, requested) ? (requested as keyof typeof fonts) : "zh-cn";
  translations.setLanguage(language);
  document.documentElement.lang = language;
  if (language === "en-us") {
    await document.fonts?.load('normal 1rem "' + fonts[language][0] + '"');
  } else {
    await hostBridge.Style.loadFont(
      { game: hostBridge.EGame.ARKNIGHTS, language, oversea: false },
      { fonts: [...fonts[language]] },
    );
  }
}

// 列表成功刷新后同步详情缓存。手动点赞不触发二次写入，防止覆盖乐观更新。
interface CacheUpdate {
  type: string;
  action: { type: string; manual?: boolean };
  query: { queryKey: unknown[]; state: { data?: { pages?: { list: DetailModel[] }[] } } };
}
function seedDetails(event: CacheUpdate) {
  if (event.type !== "updated" || event.action.type !== "success" || event.action.manual) return;
  const [scope, resource] = event.query.queryKey;
  if (scope !== postKeys.all[0] || resource !== postKeys.lists()[1]) return;
  const pages = event.query.state.data?.pages;
  if (!Array.isArray(pages)) return;
  for (const page of pages) {
    for (const post of page.list) {
      const key = postKeys.detail(post.id);
      if (queryClient.getQueryData(key) !== post) queryClient.setQueryData(key, post);
    }
  }
}

/** 同一 React 根节点承载列表、过渡层和创作弹窗，避免重复初始化媒体与缓存。 */
function App() {
  React.useEffect(() => {
    startupController.start({
      notifyReady: () => hostBridge.WebView.ready(),
      onReadyError: (error: unknown) => captureException(error, { tags: { webviewAction: "ready" } }),
      waitForFrames: frameUtils.N8,
      waitForTimeout: (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms)),
    });
  }, []);

  return (
    <QueryProvider client={queryClient}>
      <CapabilityProvider>
        <StoreProvider>
          <FluidProvider>
            <PlaybackProvider>
              <ChannelPage />
            </PlaybackProvider>
          </FluidProvider>
        </StoreProvider>
      </CapabilityProvider>
    </QueryProvider>
  );
}

initializeFonts().catch((error) => captureException(error, { tags: { webviewAction: "loadFont" } }));
queryClient.setQueryDefaults(postKeys.details(), { cacheTime: Infinity, staleTime: Infinity });
queryClient.getQueryCache().subscribe(seedDetails);
const root = ReactDOM.createRoot(document.getElementById("root")!);
startupDeadline.start();
root.render(<App />);
