"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  onShareAppMessage() {
  },
  onShareTimeline() {
  },
  data() {
    return {
      process_evenList: [],
      processList: []
    };
  },
  created() {
    this.onloadLayout();
    this.remove_old();
  },
  methods: {
    onloadLayout() {
      common_vendor.index.request({
        url: "https://lemonscloud.cn/data/getevent.php",
        method: "POST",
        header: {
          "content-type": "application/json"
        },
        success: (res) => {
          this.process_evenList = res.data;
          this.processList = this.process_evenList.filter((item) => item.status == 0);
        }
      });
    },
    remove_old() {
      common_vendor.index.request({
        url: "https://lemonscloud.cn/data/remove_old.php",
        method: "GET",
        header: {
          "content-type": "application/json"
        },
        success: (res) => {
          common_vendor.index.__f__("log", "at pages/particular/process.vue:65", res);
        }
      });
    },
    process(decisions, eventid) {
      let processinfo = {
        "eventid": eventid,
        "decision": decisions
      };
      common_vendor.index.request({
        url: "https://lemonscloud.cn/data/process.php",
        method: "POST",
        header: {
          "content-type": "application/json"
        },
        data: processinfo,
        success: (res) => {
          if (res.data === "操作成功") {
            common_vendor.index.__f__("log", "at pages/particular/process.vue:83", "pass");
            this.onloadLayout();
          } else {
            common_vendor.index.__f__("log", "at pages/particular/process.vue:87", res);
          }
        }
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.processList, (item, k0, i0) => {
      return {
        a: common_vendor.t(item.title),
        b: common_vendor.t(item.starttime),
        c: common_vendor.t(item.endtime),
        d: common_vendor.t(item.space),
        e: common_vendor.t(item.range),
        f: common_vendor.t(item.type),
        g: common_vendor.t(item.CreateTime),
        h: common_vendor.o(($event) => $options.process("pass", item.eventid)),
        i: common_vendor.o(($event) => $options.process("delete", item.eventid))
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
_sfc_main.__runtimeHooks = 6;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/particular/process.js.map
