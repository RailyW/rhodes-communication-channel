import { loadModule } from "../vendor/runtime";

// 仅在此处取得原版资源模块和宿主接口，页面通过显式导入复用。
var hostBridge = loadModule(771),
  frameUtils = loadModule(4021),
  storeUtils = loadModule(6537),
  postFormat = loadModule(3518),
  layoutUnits = loadModule(4589),
  sharedImages = loadModule(3998),
  notificationApi = loadModule(4277),
  portalApi = loadModule(5206),
  classNamesModule = loadModule(395),
  classNames = loadModule.n(classNamesModule),
  musicVisuals = loadModule(7258);

export {
  classNames,
  frameUtils,
  hostBridge,
  layoutUnits,
  musicVisuals,
  notificationApi,
  portalApi,
  postFormat,
  sharedImages,
  storeUtils,
};
