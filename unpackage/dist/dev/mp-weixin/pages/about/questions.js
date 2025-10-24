"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      generalQuestions: [
        {
          q: "待办页面出现信息错乱/白屏情况",
          a: "请检查是否登陆账号，或在微信下拉窗中，长按本小程序拖至删除，再重新打开小程序"
        },
        {
          q: "账户登录异常/失败",
          a: "请检查网络环境，或尝试重新登录。"
        },
        {
          q: "广场资料无法下载",
          a: "请检查网络环境，若多次下载失败，请稍后再试。"
        },
        {
          q: "我想提供资料文件",
          a: "投稿邮箱为service@lemonscloud.cn，投稿文件格式为非PDF文件，并在邮件正文备注适用该资料的科目名称以及开课时间和专业"
        },
        {
          q: "我发现了BUG",
          a: "点击下方蓝色字体，将问题反馈给客服"
        }
      ],
      activeIndex: null,
      otherIndex: null
    };
  },
  methods: {
    toggleCard(index) {
      this.activeIndex = this.activeIndex === index ? null : index;
    },
    clickOther(index) {
      this.otherIndex = this.otherIndex === index ? null : index;
    },
    toback() {
      if (getCurrentPages().length > 1) {
        common_vendor.index.navigateBack({ delta: 1 });
      } else {
        common_vendor.index.redirectTo({
          url: "/pages/index/my"
        });
      }
    }
  }
};
if (!Array) {
  const _component_uni_icons = common_vendor.resolveComponent("uni-icons");
  _component_uni_icons();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0,
    b: common_vendor.o(($event) => $options.toback()),
    c: common_vendor.o(() => {
    }),
    d: common_vendor.f($data.generalQuestions, (item, index, i0) => {
      return {
        a: common_vendor.t(item.q),
        b: "89034f56-0-" + i0,
        c: $data.activeIndex === index ? 1 : "",
        d: common_vendor.t(item.a),
        e: $data.activeIndex === index,
        f: "g" + index,
        g: common_vendor.o(($event) => $options.toggleCard(index), "g" + index)
      };
    }),
    e: common_vendor.p({
      type: "down"
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-89034f56"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/about/questions.js.map
