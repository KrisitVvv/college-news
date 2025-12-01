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
      //显示数据
      username: null,
      mycollege: "",
      mygrade: "",
      userauthority: "",
      selectGradeList: ["2021级", "2022级", "2023级", "2024级", "2025级", "2023级（专升本）", "2024级（专升本）", "2025级（专升本）"],
      selectCollegeList: [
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
      funList: ["联系我们", "开源计划", "同步数据", "关于小程序", "常见问题"],
      //注册提交数据
      registerName: "",
      college: "",
      grade: "",
      isSetting: false,
      isLogin: true,
      isActive: false,
      isMask: false,
      tempopenid: null,
      tempuserkey: null,
      userinfo: [],
      //修改的数据
      tempname: "",
      tempcollege: "",
      tempgrade: "",
      clickCount: 0,
      timer: null
    };
  },
  onPullDownRefresh: function() {
    this.getStorageinfo();
    setTimeout(function() {
      common_vendor.index.stopPullDownRefresh();
    }, 1e3);
  },
  onLoad() {
    this.getStorageinfo();
  },
  onUnload() {
    this.resetCounter();
  },
  methods: {
    getStorageinfo() {
      var Storageuserinfo = common_vendor.index.getStorageSync("Storageuser");
      this.tempopenid = Storageuserinfo.id;
      this.mycollege = Storageuserinfo.college;
      this.mygrade = Storageuserinfo.grade;
      this.username = Storageuserinfo.name;
      this.userauthority = Storageuserinfo.authority;
    },
    showpopup() {
      this.isActive = true;
      this.isMask = true;
    },
    hidepopup() {
      this.isActive = false;
      setTimeout(() => {
        this.isLogin = true;
        this.registerName = "";
        this.college = "";
        this.grade = "";
      }, 500);
      this.isMask = false;
      this.hidesetting();
    },
    func(item) {
      let opencontent = "小城知讯坚持技术共享的原则，欢迎各位交流借鉴";
      let content = "官方交流群：765016926<br>官方邮箱：<br>service@lemonscloud.cn";
      content = content.replace(/<br>/g, "\n");
      if (item === "关于小程序") {
        common_vendor.index.navigateTo({
          url: "/pages/about/about"
        });
      }
      if (item === "常见问题") {
        common_vendor.index.navigateTo({
          url: "/pages/about/questions"
        });
      }
      if (item === "联系我们") {
        common_vendor.index.showModal({
          title: "联系我们",
          content,
          cancelText: "知道了",
          confirmText: "复制群号",
          confirmColor: "#007AFF",
          position: "center",
          success: function(res2) {
            if (res2.confirm) {
              common_vendor.index.setClipboardData({
                data: "765016926",
                success() {
                  common_vendor.index.showToast({
                    title: "已复制群号",
                    icon: "none",
                    position: "bottom"
                  });
                }
              });
            }
          }
        });
      }
      if (item === "开源计划") {
        common_vendor.index.__f__("log", "at pages/index/my.vue:208", item);
        common_vendor.index.showModal({
          title: "开源计划",
          content: opencontent,
          cancelText: "知道了",
          confirmText: "复制仓库",
          confirmColor: "#007AFF",
          position: "center",
          success: function(res2) {
            if (res2.confirm) {
              common_vendor.index.setClipboardData({
                data: "https://gitee.com/krisit/college-news.git",
                success() {
                  common_vendor.index.showToast({
                    title: "已复制仓库地址",
                    icon: "none",
                    position: "bottom"
                  });
                }
              });
            }
          }
        });
      }
      if (item === "同步数据") {
        common_vendor.index.getStorageInfo({
          success: (res2) => {
            if (res2.keys.includes("Storageuser")) {
              this.postjson(common_vendor.index.getStorageSync("work"));
            } else {
              common_vendor.index.showToast({
                title: "请先登陆",
                duration: 2e3,
                icon: "error"
              });
            }
          }
        });
      }
    },
    postjson(tempwork) {
      common_vendor.index.showLoading({
        title: "上传中"
      });
      common_vendor.index.removeStorageSync("work");
      common_vendor.index.request({
        url: "https://lemonscloud.cn/data/up_json.php",
        method: "POST",
        header: {
          "content-type": "application/json"
        },
        data: {
          name: this.tempopenid,
          info: tempwork
        },
        success: (res2) => {
          common_vendor.index.hideLoading();
          common_vendor.index.showToast({
            title: "同步成功",
            icon: "success",
            duration: 1e3
          });
          common_vendor.index.__f__("log", "at pages/index/my.vue:270", res2.data);
          return res2.data;
        },
        fail: (err) => {
          common_vendor.index.__f__("log", "at pages/index/my.vue:274", res.err);
          return res.err;
        }
      });
    },
    getUserinfo() {
      common_vendor.index.showLoading({
        title: "登陆中"
      });
      setTimeout(() => {
        common_vendor.index.hideLoading();
        if (this.username === "") {
          common_vendor.index.showToast({
            title: "登陆超时",
            duration: 2e3,
            icon: "error"
          });
          this.hidepopup();
        }
      }, 5e3);
      common_vendor.index.login({
        "provider": "weixin",
        "onlyAuthorize": true,
        success: (res2) => {
          common_vendor.index.request({
            url: "https://lemonscloud.cn/data/getinfo.php",
            method: "POST",
            header: {
              "content-type": "application/json"
            },
            data: res2.code,
            success: (res3) => {
              common_vendor.index.__f__("log", "at pages/index/my.vue:306", res3);
              this.tempopenid = res3.data.openid;
              this.userlogin();
              common_vendor.index.hideLoading();
            }
          });
        }
      });
    },
    userlogin() {
      common_vendor.index.request({
        url: "https://lemonscloud.cn/data/login.php",
        method: "POST",
        header: {
          "content-type": "application/json"
        },
        data: this.tempopenid,
        success: (res2) => {
          if (res2.data.error === "未找到数据") {
            this.isLogin = false;
          } else {
            this.username = res2.data.name;
            this.mycollege = res2.data.college;
            this.mygrade = res2.data.grade;
            this.userauthority = res2.data.authority;
            let storageuserinfo = {
              "id": this.tempopenid,
              "name": this.username,
              "college": this.mycollege,
              "grade": this.mygrade,
              "authority": this.userauthority
            };
            common_vendor.index.setStorageSync("Storageuser", storageuserinfo);
            this.hidepopup();
          }
        }
      });
    },
    pickCollage(e) {
      var index = e.target.value;
      this.college = this.selectCollegeList[index];
    },
    pickGrade(e) {
      var index = e.target.value;
      this.grade = this.selectGradeList[index];
    },
    showSettingCard() {
      this.isSetting = true;
      this.isMask = true;
      this.tempcollege = this.mycollege;
      this.tempgrade = this.mygrade;
      this.tempname = this.username;
    },
    picktempCollage(e) {
      var index = e.target.value;
      this.tempcollege = this.selectCollegeList[index];
    },
    picktempGrade(e) {
      var index = e.target.value;
      this.tempgrade = this.selectGradeList[index];
    },
    hidesetting() {
      this.isSetting = false;
      this.isMask = false;
      this.tempname = "";
      this.tempgrade = "";
      this.tempname = "";
    },
    regist() {
      if (this.registerName === "" || this.grade === "" || this.college === "") {
        common_vendor.index.showToast({
          title: "请输入完整",
          duration: 2e3,
          icon: "none"
        });
      } else {
        let userinfo = {
          "id": this.tempopenid,
          "name": this.registerName,
          "college": this.college,
          "grade": this.grade
        };
        common_vendor.index.request({
          url: "https://lemonscloud.cn/data/register.php",
          method: "POST",
          header: {
            "content-type": "application/json"
          },
          data: userinfo,
          success: (res2) => {
            if (res2.data === "New record created successfully") {
              this.getUserinfo();
            } else {
              common_vendor.index.showToast({
                title: "注册失败，请再试一下",
                duration: 2e3,
                icon: "none"
              });
            }
          }
        });
      }
    },
    exituser() {
      common_vendor.index.showModal({
        title: "确定退出账号？",
        content: "退出账号后将会丢失未同步的数据",
        position: "center",
        confirmColor: "#007AFF",
        success: (function(res2) {
          if (res2.confirm) {
            this.hidesetting();
            common_vendor.index.showLoading({
              title: "正在退出"
            });
            setTimeout(() => {
              common_vendor.index.removeStorageSync("Storageuser");
              common_vendor.index.removeStorageSync("work");
              this.username = "";
              this.mycollege = "";
              this.mygrade = "";
              this.userauthority = "";
              common_vendor.index.hideLoading();
              common_vendor.index.startPullDownRefresh();
            }, 500);
          }
        }).bind(this)
      });
    },
    changeuserinfo() {
      common_vendor.index.showLoading({
        title: "修改中"
      });
      let newuserinfo = {
        "id": this.tempopenid,
        "name": this.tempname,
        "college": this.tempcollege,
        "grade": this.tempgrade
      };
      common_vendor.index.request({
        url: "https://lemonscloud.cn/data/modifyuserinfo.php",
        method: "POST",
        header: {
          "content-type": "application/json"
        },
        data: newuserinfo,
        success: (res2) => {
          if (res2.data === "记录更新成功") {
            this.hidesetting();
            common_vendor.index.hideLoading();
            common_vendor.index.showToast({
              title: "修改成功",
              duration: 1e3,
              icon: "success"
            });
            setTimeout(() => {
              common_vendor.index.startPullDownRefresh();
              common_vendor.index.setStorageSync("Storageuser", newuserinfo);
            }, 1e3);
          }
        }
      });
    },
    toProcess() {
      common_vendor.index.navigateTo({
        url: "/pages/particular/process"
      });
    },
    toUpLoadFile() {
      common_vendor.index.navigateTo({
        url: "/pages/document/uploadfile"
      });
    },
    showUID() {
      if (this.timer) {
        clearTimeout(this.timer);
      }
      this.clickCount++;
      if (this.clickCount === 5) {
        common_vendor.index.showModal({
          title: "你的UID",
          content: this.tempopenid,
          cancelText: "知道了",
          confirmText: "复制UID",
          confirmColor: "#007AFF",
          position: "center",
          success: function(res2) {
            if (res2.confirm) {
              common_vendor.index.setClipboardData({
                data: this.tempopenid,
                success() {
                  common_vendor.index.showToast({
                    title: "已复制UID",
                    icon: "none",
                    position: "bottom"
                  });
                }
              });
            }
          }
        });
        this.resetCounter();
        return;
      }
      this.timer = setTimeout(() => {
        this.resetCounter();
      }, 2e3);
    },
    resetCounter() {
      this.clickCount = 0;
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o(($event) => $options.showUID()),
    b: $data.username != null
  }, $data.username != null ? {
    c: common_assets._imports_0$3,
    d: common_vendor.o(($event) => $options.showSettingCard()),
    e: common_vendor.t($data.username),
    f: common_vendor.t($data.mycollege),
    g: common_vendor.t($data.mygrade),
    h: common_vendor.o(($event) => $options.showSettingCard())
  } : {
    i: common_vendor.o(($event) => $options.showpopup()),
    j: common_vendor.o(($event) => $options.showpopup())
  }, {
    k: common_vendor.f($data.funList, (item, k0, i0) => {
      return {
        a: common_vendor.t(item),
        b: common_vendor.o(($event) => $options.func(item))
      };
    }),
    l: $data.userauthority != null
  }, $data.userauthority != null ? {
    m: common_vendor.o(($event) => $options.toProcess())
  } : {}, {
    n: $data.userauthority != null
  }, $data.userauthority != null ? {
    o: common_vendor.o(($event) => $options.toUpLoadFile())
  } : {}, {
    p: $data.isActive || $data.isMask
  }, $data.isActive || $data.isMask ? {
    q: $data.isMask ? 1 : "",
    r: common_vendor.o(($event) => $options.hidepopup())
  } : {}, {
    s: common_assets._imports_0$2,
    t: $data.isLogin
  }, $data.isLogin ? {
    v: common_vendor.o(($event) => $options.getUserinfo())
  } : {}, {
    w: $data.isLogin === false
  }, $data.isLogin === false ? {
    x: $data.registerName,
    y: common_vendor.o(($event) => $data.registerName = $event.detail.value),
    z: common_vendor.t($data.college),
    A: common_vendor.o(($event) => $options.pickCollage($event)),
    B: $data.selectCollegeList,
    C: common_assets._imports_2$1,
    D: common_vendor.t($data.grade),
    E: common_vendor.o(($event) => $options.pickGrade($event)),
    F: $data.selectGradeList,
    G: common_assets._imports_2$1,
    H: common_vendor.o(($event) => $options.regist())
  } : {}, {
    I: $data.isActive ? 1 : "",
    J: $data.isLogin === false ? 1 : "",
    K: $data.isSetting
  }, $data.isSetting ? {
    L: common_vendor.o(($event) => $options.hidesetting()),
    M: common_vendor.o(($event) => $options.changeuserinfo()),
    N: $data.tempname,
    O: common_vendor.o(($event) => $data.tempname = $event.detail.value),
    P: common_vendor.t($data.tempcollege),
    Q: common_vendor.o(($event) => $options.picktempCollage($event)),
    R: $data.selectCollegeList,
    S: common_assets._imports_2$1,
    T: common_vendor.t($data.tempgrade),
    U: common_vendor.o(($event) => $options.picktempGrade($event)),
    V: $data.selectGradeList,
    W: common_assets._imports_2$1,
    X: common_vendor.o(($event) => $options.exituser())
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
_sfc_main.__runtimeHooks = 6;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/my.js.map
