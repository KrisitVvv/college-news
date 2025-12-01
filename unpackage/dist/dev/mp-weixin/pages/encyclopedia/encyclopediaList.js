"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  onLoad(options) {
    this.title = options.title;
    if (this.title == "学校部门") {
      this.showType = "department";
    } else if (this.title == "学生组织") {
      this.showType = "stu_union";
    } else if (this.title == "社团组织") {
      this.showType = "college";
    }
    this.getencyclopedia();
  },
  data() {
    return {
      showType: "",
      title: "",
      showList: [],
      onImageLoadCount: 0,
      onImageSuccessCount: 0,
      onImageDisplay: false
    };
  },
  methods: {
    getencyclopedia() {
      this.onImageDisplay = false;
      common_vendor.index.request({
        url: "https://lemonscloud.cn/data/getencyclopedia_" + this.showType + ".php",
        method: "POST",
        header: {
          "content-type": "application/json"
        },
        success: (res) => {
          common_vendor.index.__f__("log", "at pages/encyclopedia/encyclopediaList.vue:64", res);
          this.showList = res.data.data;
          this.onImageSuccessCount = res.data.total;
          common_vendor.index.__f__("log", "at pages/encyclopedia/encyclopediaList.vue:67", this.showList);
          common_vendor.index.showLoading({
            title: "加载中"
          });
        }
      });
    },
    backLayout() {
      if (getCurrentPages().length > 1) {
        common_vendor.index.navigateBack({
          delta: 1
        });
      } else {
        common_vendor.index.redirectTo({
          url: "/pages/index/home"
        });
      }
    },
    showDetail(item) {
      common_vendor.index.navigateTo({
        url: `/pages/encyclopedia/encyclopediaDetail?encyclopediaData=${encodeURIComponent(JSON.stringify(item))}`
      });
    },
    onImageLoad() {
      this.onImageLoadCount += 1;
      if (this.onImageLoadCount >= this.onImageSuccessCount) {
        common_vendor.index.hideLoading();
        this.onImageDisplay = true;
        this.onImageLoadCount = 0;
      }
    },
    onImageError() {
      common_vendor.index.hideLoading();
      this.onImageDisplay = true;
      this.onImageLoadCount = 0;
      common_vendor.index.showToast({
        title: "加载失败",
        icon: "error",
        duration: 2e3
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$4,
    b: common_vendor.o(($event) => $options.backLayout()),
    c: common_vendor.t($data.title),
    d: common_vendor.f($data.showList, (item, k0, i0) => {
      return common_vendor.e({
        a: "https://lemonscloud.cn" + item.src,
        b: common_vendor.t(item.name)
      }, $data.showType == "department" ? {} : {}, $data.showType == "stu_union" ? {} : {}, $data.showType == "college" ? {} : {}, {
        c: common_vendor.t(item.intro),
        d: common_vendor.o(($event) => $options.showDetail(item))
      });
    }),
    e: common_vendor.o(($event) => $options.onImageLoad()),
    f: common_vendor.o(($event) => $options.onImageError()),
    g: $data.showType == "department",
    h: $data.showType == "stu_union",
    i: $data.showType == "college",
    j: $data.onImageDisplay,
    k: common_vendor.o(() => {
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/encyclopedia/encyclopediaList.js.map
