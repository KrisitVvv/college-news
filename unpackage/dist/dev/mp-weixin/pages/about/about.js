"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  onShareAppMessage() {
  },
  onShareTimeline() {
  },
  data() {
    return {
      versionList: [
        {
          "version": "V 1.1.2",
          "intro": "·优化界面交互\n·新增常见问题板块",
          "mode": "Beta"
        },
        {
          "version": "V 1.1.1",
          "intro": "·优化文件下载的缓存机制",
          "mode": "Alpha"
        },
        {
          "version": "V 1.1.0",
          "intro": "·新增待办修改功能\n·新增复习资料、各类文件、通知文件板块",
          "mode": "Beta"
        },
        {
          "version": "V 1.0.2",
          "intro": "·优化事件广场的视觉效果\n·事件广场新增排序",
          "mode": "Alpha"
        },
        {
          "version": "V 1.0.1",
          "intro": "·修复未登录状况下广场界面异常问题\n·修复非ASCII码显示异常问题\n·修复年级显示不完全问题",
          "mode": "Beta"
        },
        {
          "version": "V 1.0.0",
          "intro": "·提供本地备忘录功能\n·新增微信登陆方式\n·新增信息同步功能\n·新增校内信息广场",
          "mode": "Beta"
        }
      ]
    };
  },
  methods: {}
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$2,
    b: common_vendor.f($data.versionList, (item, k0, i0) => {
      return common_vendor.e({
        a: common_vendor.t(item.version),
        b: item.mode === "Gamma"
      }, item.mode === "Gamma" ? {
        c: common_vendor.t(item.mode)
      } : {}, {
        d: item.mode === "Beta"
      }, item.mode === "Beta" ? {
        e: common_vendor.t(item.mode)
      } : {}, {
        f: item.mode === "Alpha"
      }, item.mode === "Alpha" ? {
        g: common_vendor.t(item.mode)
      } : {}, {
        h: common_vendor.t(item.intro)
      });
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
_sfc_main.__runtimeHooks = 6;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/about/about.js.map
