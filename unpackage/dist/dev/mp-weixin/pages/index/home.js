"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  onShareAppMessage() {
  },
  onShareTimeline() {
  },
  data() {
    return {
      news: 0,
      hotnews: 0,
      interestnews: 0,
      eventList: [],
      effectiveList: [],
      neweventList: [],
      func_List: [
        {
          icon: "/static/study.png",
          title: "学校部门",
          page: "/pages/encyclopedia/encyclopediaList"
        },
        {
          icon: "/static/union.png",
          title: "学生组织",
          page: "/pages/encyclopedia/encyclopediaList"
        },
        {
          icon: "/static/club.png",
          title: "社团组织",
          page: "/pages/encyclopedia/encyclopediaList"
        }
      ]
    };
  },
  onPullDownRefresh: function() {
    common_vendor.index.removeStorageSync("StorageeventList");
    this.eventList = [], this.getevent(), setTimeout(function() {
      common_vendor.index.stopPullDownRefresh();
    }, 1e3);
  },
  created() {
    this.getevent();
  },
  methods: {
    getevent() {
      common_vendor.index.request({
        url: "https://lemonscloud.cn/data/getshowevent.php",
        method: "POST",
        header: {
          "content-type": "application/json"
        },
        success: (res) => {
          this.eventList = res.data, common_vendor.index.setStorageSync("StorageeventList", this.eventList);
          const countList = this.eventList;
          var tzoffset = (/* @__PURE__ */ new Date()).getTimezoneOffset() * 6e4;
          let today = new Date(Date.now() - tzoffset).toISOString().slice(0, 10);
          this.news = countList.filter((event) => event.status == 1 && event.CreateTime.slice(
            0,
            10
          ) == today).length;
          this.effectiveList = this.eventList.filter((item) => item.status != 0);
          this.effectiveList = this.effectiveList.slice().sort((a, b) => {
            return new Date(b.hot) - new Date(a.hot);
          });
          this.neweventList = this.eventList.filter((item) => item.status != 0 && item.CreateTime.slice(0, 10) == today);
        }
      });
    },
    toeventList(entry) {
      if (entry === 1) {
        common_vendor.index.navigateTo({
          url: "/pages/particular/eventList?status=0"
        });
      }
      if (entry === 2) {
        common_vendor.index.navigateTo({
          url: "/pages/particular/eventList?status=1"
        });
      }
    },
    tostudy() {
      common_vendor.index.navigateTo({
        url: "/pages/document/study"
      });
    },
    toformdownload() {
      common_vendor.index.navigateTo({
        url: "/pages/document/download_layout?title=各类表格"
      });
    },
    tonoticedownload() {
      common_vendor.index.navigateTo({
        url: "/pages/document/download_layout?title=通知文件"
      });
    },
    tofunc(path, title) {
      common_vendor.index.navigateTo({
        url: `${path}?title=${title}`
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o(() => {
    }),
    b: common_vendor.o(($event) => $options.tostudy()),
    c: common_vendor.o(($event) => $options.toformdownload()),
    d: common_vendor.o(($event) => $options.tonoticedownload()),
    e: common_vendor.f($data.func_List, (item, k0, i0) => {
      return {
        a: item.icon,
        b: common_vendor.t(item.title),
        c: common_vendor.o(($event) => $options.tofunc(item.page, item.title))
      };
    }),
    f: $data.interestnews
  }, $data.interestnews ? {
    g: common_vendor.t($data.interestnews)
  } : {}, {
    h: common_vendor.t($data.news),
    i: common_vendor.f($data.neweventList.slice(0, 3), (item, k0, i0) => {
      return {
        a: common_vendor.t(item.type),
        b: common_vendor.t(item.title)
      };
    }),
    j: common_vendor.o(($event) => $options.toeventList(1)),
    k: common_vendor.f($data.effectiveList.slice(0, 3), (item, k0, i0) => {
      return {
        a: common_vendor.t(item.type),
        b: common_vendor.t(item.title)
      };
    }),
    l: common_vendor.o(($event) => $options.toeventList(2))
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
_sfc_main.__runtimeHooks = 6;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/home.js.map
