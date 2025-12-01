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
      options: [{
        text: "删除",
        style: {
          backgroundColor: "#ff0000"
        }
      }],
      modifycurrent: 0,
      islongPress: false,
      nowtime: (/* @__PURE__ */ new Date()).getTime(),
      modifypopup_animation: false,
      modifypopup: false,
      ismask: false,
      isWait: false,
      ismode: false,
      isActive: false,
      showPopup: false,
      modifyitem: [],
      mywork: [],
      internetCode: 200,
      selectList: [
        "全校",
        "电气工程与智能制造学院",
        "建筑与土木学院",
        "经济管理学院",
        "人文学院",
        "建筑管理学院",
        "艺术与传媒学院",
        "人工智能与大数据学院",
        "体育与大健康学院",
        "继续教育学院",
        "马克思主义学院"
      ],
      typeList: ["竞赛", "活动", "考试", "生活服务"],
      remindList: ["开始前", "结束前", "不提醒"],
      startdateData: "开始日期",
      enddateData: "结束日期",
      typeData: "请选择事件类型",
      rangeData: "全校",
      eventtitle: "",
      eventspace: "",
      modify_title: "",
      modify_content: ""
    };
  },
  onPullDownRefresh: function() {
    this.mywork = [];
    this.fetchData();
    setTimeout(function() {
      common_vendor.index.stopPullDownRefresh();
    }, 1e3);
  },
  created() {
    this.fetchData();
    var tzoffset = (/* @__PURE__ */ new Date()).getTimezoneOffset() * 6e4;
    this.nowtime = new Date(Date.now() - tzoffset);
  },
  methods: {
    fetchData() {
      common_vendor.index.getStorageInfo({
        success: (res) => {
          if (!res.keys.includes("Storageuser")) {
            common_vendor.index.__f__("log", "at pages/index/index.vue:247", "未登录");
            common_vendor.index.removeStorageSync("work");
          } else if (res.keys.includes("Storageuser") && !res.keys.includes("work")) {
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
                  common_vendor.index.__f__("log", "at pages/index/index.vue:262", res2.data);
                }
              },
              fail: (err) => {
                common_vendor.index.__f__("log", "at pages/index/index.vue:266", err);
              }
            });
          } else {
            this.mywork = common_vendor.index.getStorageSync("work");
          }
        }
      });
    },
    changeStatus(item) {
      common_vendor.index.getStorageInfo({
        success: (res) => {
          if (res.keys.includes("Storageuser")) {
            if (item.status === "true") {
              item.status = "false";
            } else {
              item.status = "true";
            }
            this.postlocaljson();
            common_vendor.index.__f__("log", "at pages/index/index.vue:286", item.status);
          } else {
            common_vendor.index.showToast({
              title: "操作失败，请先登陆",
              duration: 2e3,
              icon: "none"
            });
          }
        }
      });
    },
    postlocaljson() {
      common_vendor.index.setStorageSync("work", this.mywork);
      common_vendor.index.__f__("log", "at pages/index/index.vue:300", this.mywork);
    },
    longpress() {
      common_vendor.index.__f__("log", "at pages/index/index.vue:303", "长按事件");
      this.islongPress = true;
    },
    boxclick() {
      if (this.islongPress === false) {
        common_vendor.index.__f__("log", "at pages/index/index.vue:308", "不是长按事件");
      } else if (this.islongPress === true) {
        common_vendor.index.__f__("log", "at pages/index/index.vue:310", "长按事件");
      }
    },
    touchend() {
      setTimeout(() => {
        this.islongPress = false;
      }, 200);
    },
    showpopup() {
      this.showPopup = true;
      this.isWait = false;
      setTimeout(() => {
        this.ismask = true;
        this.isActive = true;
      }, 100);
    },
    waitpopup() {
      this.isWait = true;
      this.ismask = false;
      setTimeout(() => {
        this.isActive = false;
      }, 500);
    },
    wakepopup() {
      common_vendor.index.getStorageInfo({
        success: (res) => {
          if (res.keys.includes("Storageuser")) {
            if (this.isWait === true) {
              this.ismask = true;
              this.isActive = true;
              this.isWait = false;
            }
            if (this.showPopup === false) {
              this.showpopup();
            }
          } else {
            common_vendor.index.showToast({
              title: "请先登陆",
              duration: 2e3,
              icon: "error"
            });
          }
        }
      });
    },
    hidepopup() {
      this.isWait = false;
      this.isActive = false;
      this.startdateData = "开始日期", this.enddateData = "结束日期", this.rangeData = "全校", this.eventtitle = "", this.eventspace = "", this.typeData = "请选择事件类型";
      setTimeout(() => {
        this.showPopup = false;
      }, 500);
    },
    swap_mode(mode) {
      if (mode === "private") {
        this.ismode = false;
      } else {
        this.ismode = true;
      }
    },
    pickrange(e) {
      var index = e.target.value;
      this.rangeData = this.selectList[index];
    },
    picktype(e) {
      var index = e.target.value;
      this.typeData = this.typeList[index];
    },
    pickstartdate(e) {
      let starttime = e.target.value;
      if (this.enddateData === "结束日期") {
        this.startdateData = starttime;
      } else {
        let time = new Date(starttime);
        let etime = new Date(this.enddateData);
        if (time.getTime() > etime.getTime()) {
          common_vendor.index.showToast({
            title: "开始日期不合法",
            icon: "error",
            duration: 2e3
          });
        } else {
          this.startdateData = starttime;
        }
      }
    },
    pickenddate(e) {
      let endttime = e.target.value;
      if (this.startdateData === "开始日期") {
        this.enddateData = endttime;
      } else {
        let time = new Date(endttime);
        let stime = new Date(this.startdateData);
        if (time.getTime() < stime.getTime()) {
          common_vendor.index.showToast({
            title: "结束日期不合法",
            icon: "error",
            duration: 2e3
          });
        } else {
          this.enddateData = endttime;
        }
      }
    },
    addwork() {
      common_vendor.index.getStorageInfo({
        success: (res) => {
          if (res.keys.includes("Storageuser")) {
            if (this.eventtitle === "" || this.eventspace === "" || this.startdateData === "开始日期" || this.enddateData === "结束日期" || this.typeData === "请选择事件类型") {
              common_vendor.index.showToast({
                title: "请输入完整",
                icon: "error",
                duration: 2e3
              });
            } else if (this.ismode === true) {
              let newwork = {
                "title": this.eventtitle,
                "starttime": this.startdateData,
                "endtime": this.enddateData,
                "space": this.eventspace,
                "type": this.typeData,
                "range": this.rangeData,
                "status": "false",
                "remind": "不提醒"
              };
              common_vendor.index.request({
                url: "https://lemonscloud.cn/data/postevent.php",
                method: "POST",
                header: {
                  "content-type": "application/json"
                },
                data: newwork,
                success: (res2) => {
                  if (res2.data === "New record created successfully") {
                    common_vendor.index.showToast({
                      title: "提交成功，正在审核中",
                      duration: 2e3,
                      icon: "success"
                    });
                    this.mywork.unshift(newwork);
                    this.postlocaljson();
                    this.hidepopup();
                  } else {
                    common_vendor.index.__f__("log", "at pages/index/index.vue:459", res2);
                    common_vendor.index.showToast({
                      title: "载入失败，请再试一下",
                      duration: 2e3,
                      icon: "none"
                    });
                  }
                }
              });
            } else {
              let newwork = {
                "title": this.eventtitle,
                "starttime": this.startdateData,
                "endtime": this.enddateData,
                "space": this.eventspace,
                "type": this.typeData,
                "range": this.rangeData,
                "status": "false"
              };
              common_vendor.index.showToast({
                title: "添加成功",
                duration: 2e3,
                icon: "success"
              });
              this.mywork.unshift(newwork);
              this.postlocaljson();
              this.hidepopup();
            }
          } else {
            common_vendor.index.showToast({
              title: "请先登陆",
              duration: 2e3,
              icon: "none"
            });
          }
        }
      });
    },
    swipeclick(targetitem) {
      this.mywork = this.mywork.filter((item) => JSON.stringify(item) !== JSON.stringify(targetitem));
      this.postlocaljson();
    },
    hidemodifypopup() {
      this.modifypopup_animation = false;
      setTimeout(() => {
        this.modifypopup = false;
        this.modifyitem = [];
      }, 500);
    },
    tomodify(item) {
      this.modifyitem = JSON.parse(JSON.stringify(item));
      if (!("remind" in this.modifyitem)) {
        this.modifyitem.remind = "不提醒";
      }
      this.modifypopup = true;
      setTimeout(() => {
        this.modifypopup_animation = true;
      }, 1);
    },
    modifystatus() {
      if (this.modifyitem.status == "false") {
        this.modifyitem.status = "true";
      } else {
        this.modifyitem.status = "false";
      }
    },
    remindrange(e) {
      var index = e.target.value;
      this.modifyitem.remind = this.remindList[index];
    },
    tomodify_input(name) {
      this.modify_title = name;
      this.modifycurrent = 1;
      this.getmodify_content();
    },
    getmodify_content() {
      switch (this.modify_title) {
        case "参与方式":
          this.modify_content = this.modifyitem.space;
          break;
        case "待办名称":
          this.modify_content = this.modifyitem.title;
          break;
      }
    },
    backmodify() {
      this.modifycurrent = 0;
    },
    confirmmodify() {
      if (!this.modify_content || this.modify_content.trim() === "") {
        common_vendor.index.showToast({
          title: "不能为空",
          duration: 2e3,
          icon: "none"
        });
      } else {
        switch (this.modify_title) {
          case "参与方式":
            this.modifyitem.space = this.modify_content;
            break;
          case "待办名称":
            this.modifyitem.title = this.modify_content;
            break;
        }
        this.backmodify();
        this.modify_content = "";
      }
    },
    modifystartdate(e) {
      let starttime = e.target.value;
      let time = new Date(starttime);
      let etime = new Date(this.modifyitem.endtime);
      if (time.getTime() > etime.getTime()) {
        common_vendor.index.showToast({
          title: "开始日期不合法",
          icon: "error",
          duration: 2e3
        });
      } else {
        this.modifyitem.starttime = starttime;
      }
    },
    modifyenddate(e) {
      let endttime = e.target.value;
      let time = new Date(endttime);
      let stime = new Date(this.modifyitem.starttime);
      if (time.getTime() < stime.getTime()) {
        common_vendor.index.showToast({
          title: "结束日期不合法",
          icon: "error",
          duration: 2e3
        });
      } else {
        this.modifyitem.endtime = endttime;
      }
    },
    modifywork() {
      const itemIndex = this.mywork.findIndex((item) => item.id === this.modifyitem.id);
      if (itemIndex !== -1) {
        this.mywork = [
          ...this.mywork.slice(0, itemIndex),
          this.modifyitem,
          ...this.mywork.slice(itemIndex + 1)
        ];
        this.postlocaljson();
        common_vendor.index.showToast({ title: "修改成功", duration: 1500, icon: "none" });
      }
      this.hidemodifypopup();
    }
  }
};
if (!Array) {
  const _easycom_uni_swipe_action_item2 = common_vendor.resolveComponent("uni-swipe-action-item");
  const _easycom_uni_swipe_action2 = common_vendor.resolveComponent("uni-swipe-action");
  (_easycom_uni_swipe_action_item2 + _easycom_uni_swipe_action2)();
}
const _easycom_uni_swipe_action_item = () => "../../uni_modules/uni-swipe-action/components/uni-swipe-action-item/uni-swipe-action-item.js";
const _easycom_uni_swipe_action = () => "../../uni_modules/uni-swipe-action/components/uni-swipe-action/uni-swipe-action.js";
if (!Math) {
  (_easycom_uni_swipe_action_item + _easycom_uni_swipe_action)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o(($event) => $options.wakepopup()),
    b: common_assets._imports_0$1,
    c: $data.internetCode === 404
  }, $data.internetCode === 404 ? {} : {}, {
    d: common_vendor.f($data.mywork, (item, k0, i0) => {
      return common_vendor.e({
        a: item.status === "false"
      }, item.status === "false" ? common_vendor.e({
        b: common_vendor.t(item.title),
        c: common_vendor.t(item.starttime),
        d: common_vendor.t(item.endtime),
        e: common_vendor.t(item.space),
        f: new Date(item.starttime).getTime() > this.nowtime
      }, new Date(item.starttime).getTime() > this.nowtime ? {
        g: common_vendor.t(((new Date(item.starttime).getTime() - this.nowtime) / 864e5).toFixed(2))
      } : {}, {
        h: new Date(item.starttime).getTime() <= this.nowtime && new Date(item.endtime).getTime() > this.nowtime
      }, new Date(item.starttime).getTime() <= this.nowtime && new Date(item.endtime).getTime() > this.nowtime ? {
        i: common_vendor.t(((new Date(item.endtime).getTime() - this.nowtime) / 864e5).toFixed(2))
      } : {}, {
        j: new Date(item.endtime).getTime() < this.nowtime
      }, new Date(item.endtime).getTime() < this.nowtime ? {
        k: common_vendor.t(((this.nowtime - new Date(item.endtime).getTime()) / 864e5).toFixed(2))
      } : {}, {
        l: item.status === "true",
        m: common_vendor.o(($event) => $options.changeStatus(item), item.id),
        n: common_vendor.o(() => {
        }, item.id),
        o: common_vendor.o(($event) => $options.tomodify(item), item.id),
        p: common_vendor.o(($event) => $options.swipeclick(item), item.id),
        q: "33a18128-1-" + i0 + "," + ("33a18128-0-" + i0),
        r: common_vendor.p({
          ["right-options"]: $data.options,
          ["auto-close"]: true
        }),
        s: "33a18128-0-" + i0
      }) : {}, {
        t: item.id
      });
    }),
    e: common_vendor.f($data.mywork, (item, k0, i0) => {
      return common_vendor.e({
        a: item.status === "true"
      }, item.status === "true" ? common_vendor.e({
        b: common_vendor.t(item.title),
        c: common_vendor.t(item.starttime),
        d: common_vendor.t(item.endtime),
        e: common_vendor.t(item.space),
        f: new Date(item.starttime).getTime() > this.nowtime
      }, new Date(item.starttime).getTime() > this.nowtime ? {
        g: common_vendor.t(((new Date(item.starttime).getTime() - this.nowtime) / 864e5).toFixed(2))
      } : {}, {
        h: new Date(item.starttime).getTime() <= this.nowtime && new Date(item.endtime).getTime() > this.nowtime
      }, new Date(item.starttime).getTime() <= this.nowtime && new Date(item.endtime).getTime() > this.nowtime ? {
        i: common_vendor.t(((new Date(item.endtime).getTime() - this.nowtime) / 864e5).toFixed(2))
      } : {}, {
        j: new Date(item.endtime).getTime() < this.nowtime
      }, new Date(item.endtime).getTime() < this.nowtime ? {
        k: common_vendor.t(((this.nowtime - new Date(item.endtime).getTime()) / 864e5).toFixed(2))
      } : {}, {
        l: item.status === "true",
        m: common_vendor.o(($event) => $options.changeStatus(item), item.id),
        n: common_vendor.o(() => {
        }, item.id),
        o: common_vendor.o(($event) => $options.tomodify(item), item.id),
        p: common_vendor.o(($event) => $options.swipeclick(item), item.id),
        q: "33a18128-3-" + i0 + "," + ("33a18128-2-" + i0),
        r: common_vendor.p({
          ["right-options"]: $data.options,
          ["auto-close"]: true
        }),
        s: "33a18128-2-" + i0
      }) : {}, {
        t: item.id
      });
    }),
    f: common_vendor.o(() => {
    }),
    g: $data.showPopup && $data.isActive
  }, $data.showPopup && $data.isActive ? {
    h: $data.ismask ? 1 : "",
    i: common_vendor.o(($event) => $options.waitpopup())
  } : {}, {
    j: $data.showPopup
  }, $data.showPopup ? common_vendor.e({
    k: common_vendor.o(($event) => $options.hidepopup()),
    l: common_vendor.o(($event) => $options.addwork()),
    m: !$data.ismode
  }, !$data.ismode ? {
    n: common_vendor.o(($event) => $options.swap_mode("private"))
  } : {}, {
    o: $data.ismode
  }, $data.ismode ? {
    p: common_vendor.o(($event) => $options.swap_mode("private"))
  } : {}, {
    q: $data.ismode
  }, $data.ismode ? {
    r: common_vendor.o(($event) => $options.swap_mode("public"))
  } : {}, {
    s: !$data.ismode
  }, !$data.ismode ? {
    t: common_vendor.o(($event) => $options.swap_mode("public"))
  } : {}, {
    v: $data.eventtitle,
    w: common_vendor.o(($event) => $data.eventtitle = $event.detail.value),
    x: common_vendor.t($data.startdateData),
    y: common_vendor.o(($event) => $options.pickstartdate($event)),
    z: common_vendor.t($data.enddateData),
    A: common_vendor.o(($event) => $options.pickenddate($event)),
    B: $data.eventspace,
    C: common_vendor.o(($event) => $data.eventspace = $event.detail.value),
    D: common_vendor.t($data.typeData),
    E: common_vendor.o(($event) => $options.picktype($event)),
    F: $data.typeList,
    G: $data.ismode
  }, $data.ismode ? {
    H: common_vendor.t($data.rangeData),
    I: common_vendor.o(($event) => $options.pickrange($event)),
    J: $data.selectList
  } : {}, {}, {
    K: $data.isActive ? 1 : "",
    L: $data.isWait ? 1 : "",
    M: common_vendor.o(($event) => $options.wakepopup())
  }) : {}, {
    N: $data.modifypopup
  }, $data.modifypopup ? {
    O: $data.modifypopup_animation ? 1 : "",
    P: common_vendor.o(($event) => $options.hidemodifypopup())
  } : {}, {
    Q: $data.modifypopup
  }, $data.modifypopup ? common_vendor.e({
    R: common_vendor.t($data.modifyitem.status == "true" ? "已完成" : "未完成"),
    S: $data.modifyitem.status == "true"
  }, $data.modifyitem.status == "true" ? {
    T: common_vendor.o(($event) => $options.modifystatus())
  } : {
    U: common_vendor.o(($event) => $options.modifystatus())
  }, {
    V: common_vendor.t($data.modifyitem.title),
    W: common_assets._imports_2,
    X: common_vendor.o(($event) => $options.tomodify_input("待办名称")),
    Y: common_vendor.t($data.modifyitem.space),
    Z: common_assets._imports_2,
    aa: common_vendor.o(($event) => $options.tomodify_input("参与方式")),
    ab: common_vendor.t($data.modifyitem.starttime),
    ac: common_vendor.o(($event) => $options.modifystartdate($event)),
    ad: common_vendor.t($data.modifyitem.endtime),
    ae: common_vendor.o(($event) => $options.modifyenddate($event)),
    af: common_vendor.t($data.modifyitem.remind),
    ag: common_vendor.o(($event) => $options.remindrange($event)),
    ah: $data.remindList,
    ai: common_assets._imports_2,
    aj: common_vendor.o(($event) => $options.hidemodifypopup()),
    ak: common_vendor.o(($event) => $options.modifywork()),
    al: common_vendor.o(() => {
    }),
    am: common_assets._imports_0,
    an: common_vendor.o(($event) => $options.backmodify()),
    ao: common_vendor.t($data.modify_title),
    ap: common_vendor.o(($event) => $options.confirmmodify()),
    aq: $data.modify_content,
    ar: common_vendor.o(($event) => $data.modify_content = $event.detail.value),
    as: common_vendor.o(() => {
    }),
    at: $data.modifypopup_animation ? 1 : "",
    av: $data.modifycurrent
  }) : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
_sfc_main.__runtimeHooks = 6;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
