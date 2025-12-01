"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      encyclopediaData: [],
      encyclopediaOtherData: []
    };
  },
  onLoad(options) {
    common_vendor.index.showLoading({
      title: "加载中"
    });
    const encyclopediaDataStr = decodeURIComponent(options.encyclopediaData);
    this.encyclopediaData = JSON.parse(encyclopediaDataStr);
    this.getintroData();
  },
  methods: {
    getintroData() {
      var localurl = "https://lemonscloud.cn" + this.encyclopediaData.moreinfo;
      common_vendor.index.request({
        url: localurl,
        success: (res) => {
          if (res.statusCode === 404) {
            internetCode = 404;
          } else {
            this.encyclopediaOtherData = res.data.encyclopediaOtherData;
            common_vendor.index.hideLoading();
            common_vendor.index.__f__("log", "at pages/encyclopedia/encyclopediaDetail.vue:136", res.data.encyclopediaOtherData);
          }
        },
        fail: (err) => {
          common_vendor.index.hideLoading();
          common_vendor.index.showToast({
            title: "加载失败",
            icon: "error",
            duration: 2e3
          });
          common_vendor.index.__f__("log", "at pages/encyclopedia/encyclopediaDetail.vue:146", err);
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
          url: "/pages/encyclopedia/encyclopediaList"
        });
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$4,
    b: common_vendor.o(($event) => $options.backLayout()),
    c: common_vendor.t($data.encyclopediaData.name),
    d: "https://lemonscloud.cn" + $data.encyclopediaData.src,
    e: common_vendor.t($data.encyclopediaData.name),
    f: common_vendor.t($data.encyclopediaData.intro),
    g: common_vendor.f($data.encyclopediaOtherData, (item, k0, i0) => {
      return common_vendor.e({
        a: item.type === "CardIntroduce"
      }, item.type === "CardIntroduce" ? {
        b: common_vendor.t(item.title),
        c: common_vendor.f(item.CardIntroduceItems, (items, index, i1) => {
          return {
            a: common_vendor.t(items.name),
            b: common_vendor.t(items.desc),
            c: index
          };
        })
      } : {}, {
        d: item.type === "PublicPlatform"
      }, item.type === "PublicPlatform" ? {
        e: common_vendor.t(item.title),
        f: "https://lemonscloud.cn" + item.mainicon,
        g: common_vendor.t(item.wechatName),
        h: common_vendor.f(item.otherPlatforms, (platform, index, i1) => {
          return {
            a: platform.icon,
            b: common_vendor.t(platform.name),
            c: common_vendor.t(platform.account),
            d: index
          };
        })
      } : {}, {
        i: item.type === "BasicIntroduce"
      }, item.type === "BasicIntroduce" ? {
        j: common_vendor.t(item.title),
        k: common_vendor.t(item.intro)
      } : {}, {
        l: item.type === "ChatInformation"
      }, item.type === "ChatInformation" ? common_vendor.e({
        m: common_vendor.t(item.title),
        n: item.officeLocation != ""
      }, item.officeLocation != "" ? {
        o: common_vendor.t(item.officeLocation)
      } : {}, {
        p: item.officePhone != ""
      }, item.officePhone != "" ? {
        q: common_vendor.t(item.officePhone)
      } : {}, {
        r: item.officeHours != ""
      }, item.officeHours != "" ? {
        s: common_vendor.t(item.officeHours)
      } : {}) : {});
    }),
    h: common_vendor.o(() => {
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-4fcf6ea1"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/encyclopedia/encyclopediaDetail.js.map
