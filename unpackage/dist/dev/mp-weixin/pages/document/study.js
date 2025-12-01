"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  onShareAppMessage() {
  },
  onShareTimeline() {
  },
  created() {
    this.getstudyList();
  },
  data() {
    return {
      studyList: []
    };
  },
  methods: {
    getstudyList() {
      common_vendor.index.request({
        url: "https://lemonscloud.cn/data/getstudyList.php",
        method: "POST",
        header: {
          "content-type": "application/json"
        },
        success: (res) => {
          this.studyList = res.data;
        }
      });
    },
    toback() {
      if (getCurrentPages().length > 1) {
        common_vendor.index.navigateBack({ delta: 1 });
      } else {
        common_vendor.index.redirectTo({
          url: "/pages/index/home"
        });
      }
    },
    todownload(title) {
      common_vendor.index.navigateTo({
        url: "/pages/document/download_layout?title=" + title
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0,
    b: common_vendor.o(($event) => $options.toback()),
    c: common_vendor.f($data.studyList, (item, k0, i0) => {
      return {
        a: common_vendor.t(item.subject),
        b: common_vendor.t(item.cnt),
        c: common_vendor.o(($event) => $options.todownload(item.subject))
      };
    }),
    d: common_assets._imports_1$1,
    e: common_assets._imports_2,
    f: common_vendor.o(() => {
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
_sfc_main.__runtimeHooks = 6;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/document/study.js.map
