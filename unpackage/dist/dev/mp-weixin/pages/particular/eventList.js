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
      mywork: [],
      currentswiper: "",
      eventList: [],
      todaynewsList: [],
      select_mode: "按热度排序",
      modeList: ["按热度排序", "按发布日期排序", "按结束日期排序"]
    };
  },
  onLoad(options) {
    this.changeList(options.status);
  },
  created() {
    this.fetchData();
    common_vendor.index.getStorageInfo({
      success: (res) => {
        this.eventList = common_vendor.index.getStorageSync("StorageeventList");
        this.eventList = this.eventList.slice().sort((a, b) => {
          return new Date(b.hot) - new Date(a.hot);
        });
        common_vendor.index.__f__("log", "at pages/particular/eventList.vue:80", this.eventList);
        var tzoffset = (/* @__PURE__ */ new Date()).getTimezoneOffset() * 6e4;
        let today = new Date(Date.now() - tzoffset).toISOString().slice(0, 10);
        this.todaynewsList = this.eventList.filter((event) => event.status == 1 && event.CreateTime.slice(0, 10) == today);
      }
    });
  },
  methods: {
    fetchData() {
      common_vendor.index.getStorageInfo({
        success: (res) => {
          if (!res.keys.includes("Storageuser"))
            ;
          else if (res.keys.includes("Storageuser") && !res.keys.includes("work")) {
            var name = common_vendor.index.getStorageSync("Storageuser").id;
            var localurl = "https://lemonscloud.cn/data/" + name + ".json";
            common_vendor.index.request({
              url: localurl,
              success: (res2) => {
                if (res2.statusCode === 404) {
                  internetCode = 404;
                } else {
                  let data = res2.data;
                  common_vendor.index.setStorageSync("work", data.info);
                  this.mywork = data.info;
                  common_vendor.index.__f__("log", "at pages/particular/eventList.vue:105", res2.data);
                }
              },
              fail: (err) => {
                common_vendor.index.__f__("log", "at pages/particular/eventList.vue:109", err);
              }
            });
          } else {
            this.mywork = common_vendor.index.getStorageSync("work");
          }
        }
      });
    },
    changeswiper(e) {
      this.currentswiper = e.detail.current;
    },
    changeList(targetindex) {
      setTimeout(() => {
        this.currentswiper = targetindex;
      }, 50);
    },
    backLayout() {
      common_vendor.index.navigateBack({ delta: 1 });
    },
    checkLikeStatus(eventid) {
      if (this.mywork == "")
        ;
      else {
        return this.mywork.some((item) => item.id === eventid);
      }
    },
    addlike(item) {
      common_vendor.index.getStorageInfo({
        success: (res) => {
          if (!res.keys.includes("Storageuser")) {
            common_vendor.index.showToast({
              title: "请先登陆",
              icon: "none",
              duration: 1e3
            });
            common_vendor.index.removeStorageSync("work");
          } else {
            let newwork = {
              "id": item.eventid,
              "title": item.title,
              "starttime": item.starttime,
              "endtime": item.endtime,
              "space": item.space,
              "type": item.type,
              "range": item.range,
              "status": "false",
              "remind": "不提醒"
            };
            this.mywork.unshift(newwork);
            common_vendor.index.setStorageSync("work", this.mywork);
            let hotinfo = {
              "id": item.eventid,
              "option": "like"
            };
            common_vendor.index.showToast({
              title: "已添加到我的待办",
              icon: "success",
              duration: 1e3
            });
            common_vendor.index.request({
              url: "https://lemonscloud.cn/data/hot.php",
              method: "POST",
              header: {
                "content-type": "application/json"
              },
              data: hotinfo,
              success: (res2) => {
                if (res2.data.message === "Operation successful") {
                  common_vendor.index.__f__("log", "at pages/particular/eventList.vue:179", "success");
                } else {
                  common_vendor.index.__f__("log", "at pages/particular/eventList.vue:182", res2);
                }
              }
            });
          }
        }
      });
    },
    removelike(removeeventid) {
      this.mywork = this.mywork.filter((thing) => thing.id !== removeeventid);
      common_vendor.index.setStorageSync("work", this.mywork);
      common_vendor.index.showToast({
        title: "已取消添加",
        icon: "none",
        duration: 1e3
      });
      let hotinfo = {
        "id": removeeventid,
        "option": "unlike"
      };
      common_vendor.index.request({
        url: "https://lemonscloud.cn/data/hot.php",
        method: "POST",
        header: {
          "content-type": "application/json"
        },
        data: hotinfo,
        success: (res) => {
          if (res.data.message === "Operation successful") {
            common_vendor.index.__f__("log", "at pages/particular/eventList.vue:211", "success");
          } else {
            common_vendor.index.__f__("log", "at pages/particular/eventList.vue:214", res);
          }
        }
      });
    },
    pickmode(e) {
      var index = e.target.value;
      this.select_mode = this.modeList[index];
      if (this.select_mode === "按发布日期排序") {
        this.eventList = this.eventList.slice().sort((a, b) => {
          return new Date(a.CreateTime) - new Date(b.CreateTime);
        });
      }
      if (this.select_mode === "按结束日期排序") {
        this.eventList = this.eventList.slice().sort((a, b) => {
          return new Date(a.endtime) - new Date(b.endtime);
        });
      }
      if (this.select_mode === "按热度排序") {
        this.eventList = this.eventList.slice().sort((a, b) => {
          return new Date(b.hot) - new Date(a.hot);
        });
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_assets._imports_0$4,
    b: common_vendor.o(($event) => $options.backLayout()),
    c: $data.currentswiper == 0
  }, $data.currentswiper == 0 ? {} : {
    d: common_vendor.o(($event) => $options.changeList(0))
  }, {
    e: $data.currentswiper == 1
  }, $data.currentswiper == 1 ? {} : {
    f: common_vendor.o(($event) => $options.changeList(1))
  }, {
    g: $data.currentswiper == 1
  }, $data.currentswiper == 1 ? {
    h: common_vendor.t($data.select_mode),
    i: common_assets._imports_1,
    j: common_vendor.o(($event) => $options.pickmode($event)),
    k: $data.modeList
  } : {}, {
    l: common_vendor.f($data.todaynewsList, (item, k0, i0) => {
      return common_vendor.e({
        a: common_vendor.t(item.type),
        b: $options.checkLikeStatus(item.eventid)
      }, $options.checkLikeStatus(item.eventid) ? {
        c: common_assets._imports_2$2,
        d: common_vendor.o(($event) => $options.removelike(item.eventid))
      } : {
        e: common_assets._imports_3,
        f: common_vendor.o(($event) => $options.addlike(item))
      }, {
        g: common_vendor.t(item.title),
        h: common_vendor.t(item.starttime),
        i: common_vendor.t(item.endtime),
        j: common_vendor.t(item.space),
        k: common_vendor.t(item.range)
      });
    }),
    m: common_vendor.f($data.eventList, (item, k0, i0) => {
      return common_vendor.e({
        a: common_vendor.t(item.type),
        b: $options.checkLikeStatus(item.eventid)
      }, $options.checkLikeStatus(item.eventid) ? {
        c: common_assets._imports_2$2,
        d: common_vendor.o(($event) => $options.removelike(item.eventid))
      } : {
        e: common_assets._imports_3,
        f: common_vendor.o(($event) => $options.addlike(item))
      }, {
        g: common_vendor.t(item.title),
        h: common_vendor.t(item.starttime),
        i: common_vendor.t(item.endtime),
        j: common_vendor.t(item.space),
        k: common_vendor.t(item.range)
      });
    }),
    n: common_vendor.o((...args) => $options.changeswiper && $options.changeswiper(...args)),
    o: $data.currentswiper,
    p: common_vendor.o(() => {
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
_sfc_main.__runtimeHooks = 6;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/particular/eventList.js.map
