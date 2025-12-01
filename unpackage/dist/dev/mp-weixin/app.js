"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
if (!Math) {
  "./pages/index/index.js";
  "./pages/index/home.js";
  "./pages/index/my.js";
  "./pages/about/about.js";
  "./pages/particular/process.js";
  "./pages/particular/eventList.js";
  "./pages/document/study.js";
  "./pages/document/download_layout.js";
  "./pages/encyclopedia/encyclopediaList.js";
  "./pages/about/questions.js";
  "./pages/encyclopedia/encyclopediaDetail.js";
  "./pages/document/uploadfile.js";
}
const _sfc_main = {
  onLaunch: function() {
    common_vendor.index.__f__("log", "at App.vue:4", "App Launch");
  },
  onShow: function() {
    common_vendor.index.__f__("log", "at App.vue:7", "App Show");
  },
  onHide: function() {
    common_vendor.index.__f__("log", "at App.vue:10", "App Hide");
  },
  globalData: {
    baseUrl: "https://lemonscloud.cn"
    // 根据实际情况修改为你的服务器地址
  }
};
App({
  onLaunch: function(options) {
    const fs = common_vendor.wx$1.getFileSystemManager();
    const logDirPath = `${common_vendor.wx$1.env.USER_DATA_PATH}/miniprogramLog`;
    fs.access({
      path: logDirPath,
      success: () => {
        common_vendor.index.__f__("log", "at App.vue:26", "Directory exists");
        checkAndCreateFiles();
      },
      fail: () => {
        common_vendor.index.__f__("log", "at App.vue:30", "Directory does not exist, creating it");
        fs.mkdir({
          dirPath: logDirPath,
          success: () => {
            common_vendor.index.__f__("log", "at App.vue:34", "Directory created successfully");
            checkAndCreateFiles();
          },
          fail: (err) => {
            common_vendor.index.__f__("error", "at App.vue:38", "Failed to create directory", err);
          }
        });
      }
    });
    this.autoUpdate();
  },
  globalData: {
    baseUrl: "http://lemonscloud.cn"
    // 根据实际情况修改为你的服务器地址
  },
  autoUpdate: function() {
    common_vendor.index.__f__("log", "at App.vue:49", /* @__PURE__ */ new Date());
    var self = this;
    if (common_vendor.wx$1.canIUse("getUpdateManager")) {
      const updateManager = common_vendor.wx$1.getUpdateManager();
      updateManager.onCheckForUpdate(function(res) {
        if (res.hasUpdate) {
          updateManager.onUpdateReady(function() {
            common_vendor.index.__f__("log", "at App.vue:60", /* @__PURE__ */ new Date());
            common_vendor.wx$1.showModal({
              title: "更新提示",
              content: "新版本已经准备好，是否重启应用？",
              success: function(res2) {
                if (res2.confirm) {
                  common_vendor.index.removeStorageSync("work");
                  updateManager.applyUpdate();
                } else if (res2.cancel) {
                  common_vendor.wx$1.showModal({
                    title: "温馨提示~",
                    content: "本次版本更新涉及到新的功能添加，旧版本无法正常访问的哦~",
                    success: function(res3) {
                      self.autoUpdate();
                      return;
                    }
                  });
                }
              }
            });
          });
          updateManager.onUpdateFailed(function() {
            common_vendor.wx$1.showModal({
              title: "已经有新版本了哟~",
              content: "新版本已经上线啦~，请您删除当前小程序，重新搜索打开哟~"
            });
          });
        }
      });
    } else {
      common_vendor.wx$1.showModal({
        title: "提示",
        content: "当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试。"
      });
    }
  }
});
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  return {
    app
  };
}
_sfc_main.globalData = {
  baseUrl: "http://lemonscloud.cn"
  // 根据实际情况修改为你的服务器地址
};
createApp().app.mount("#app");
exports.createApp = createApp;
//# sourceMappingURL=../.sourcemap/mp-weixin/app.js.map
