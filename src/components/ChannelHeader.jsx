import { sharedImages } from "../bridge/runtime";
import { loadModule } from "../vendor/runtime";

// 左上角标题和退出入口，加载时仍按原版显示。
var headerClass = "ZoIMzd";
let backdropClasses = {
  hidden: "",
  visible: "FeOKJe",
  closing: "bwJI5Q",
};
function ChannelHeader(e) {
  let { onExit, detailBackdrop } = e,
    r =
      null === detailBackdrop
        ? headerClass
        : "".concat(headerClass, " ").concat("EpsjE0", " ").concat(backdropClasses[detailBackdrop]);
  return (
    <header className={r} data-backdrop-header="">
      <button type="button" className="ne601M" onClick={onExit}>
        <sharedImages.p className="aRO6YS" src={loadModule(4463)} />
      </button>
      <sharedImages.p className="WVHG9C" src={loadModule(6119)} />
      <span className="RAWuXR" data-backdrop-header-text="">
        {"-/"}
      </span>
      <span className="j9ursE" data-backdrop-header-text="">
        {"Rhodes Island Communication Channel."}
      </span>
    </header>
  );
}

export { ChannelHeader };
