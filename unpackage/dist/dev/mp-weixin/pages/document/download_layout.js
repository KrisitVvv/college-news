"use strict";
const common_vendor = require("../../common/vendor.js");
const pages_document_findMatchingItem = require("./findMatchingItem.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  onShareAppMessage() {
  },
  onShareTimeline() {
  },
  onLoad(options) {
    this.title = options.title;
    if (this.title == "各类表格") {
      this.getformdownloadList();
    } else if (this.title == "通知文件") {
      this.getnoticedownloadList();
    } else {
      this.getdownloadList();
    }
  },
  data() {
    return {
      title: "",
      downloadList: [],
      localfile: [],
      localpath: ""
    };
  },
  created() {
    common_vendor.index.getStorageInfo({
      success: (res) => {
        if (!res.keys.includes("savefileStorage")) {
          common_vendor.index.__f__("log", "at pages/document/download_layout.vue:61", "无本地文件");
        } else {
          this.localfile = common_vendor.index.getStorageSync("savefileStorage");
          common_vendor.index.__f__("log", "at pages/document/download_layout.vue:65", this.localfile);
        }
      }
    });
  },
  methods: {
    getdownloadList() {
      common_vendor.index.request({
        url: "https://lemonscloud.cn/data/getdownloadList.php",
        method: "POST",
        header: {
          "content-type": "application/x-www-form-urlencoded"
        },
        data: {
          subject: this.title
        },
        success: (res) => {
          this.downloadList = res.data;
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/document/download_layout.vue:85", "请求失败:", err);
          common_vendor.index.showToast({
            title: "获取数据失败",
            icon: "none"
          });
        }
      });
    },
    getformdownloadList() {
      common_vendor.index.request({
        url: "https://lemonscloud.cn/data/getformdownloadList.php",
        method: "POST",
        header: {
          "content-type": "application/x-www-form-urlencoded"
        },
        success: (res) => {
          common_vendor.index.__f__("log", "at pages/document/download_layout.vue:101", res);
          this.downloadList = res.data;
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/document/download_layout.vue:105", "请求失败:", err);
          common_vendor.index.showToast({
            title: "获取数据失败",
            icon: "none"
          });
        }
      });
    },
    getnoticedownloadList() {
      common_vendor.index.request({
        url: "https://lemonscloud.cn/data/getnoticedownloadList.php",
        method: "POST",
        header: {
          "content-type": "application/x-www-form-urlencoded"
        },
        success: (res) => {
          common_vendor.index.__f__("log", "at pages/document/download_layout.vue:121", res);
          this.downloadList = res.data;
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/document/download_layout.vue:125", "请求失败:", err);
          common_vendor.index.showToast({
            title: "获取数据失败",
            icon: "none"
          });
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
    download_internet(item) {
      common_vendor.index.showLoading({
        title: "下载中..."
      });
      const fileUrl = `https://lemonscloud.cn/data/document/${item.download}`;
      common_vendor.index.__f__("log", "at pages/document/download_layout.vue:147", fileUrl);
      const downloadTask = common_vendor.index.downloadFile({
        url: fileUrl,
        success: (downloadRes) => {
          if (downloadRes.statusCode === 200) {
            common_vendor.index.__f__("log", "at pages/document/download_layout.vue:152", "下载成功");
            const fileName = fileUrl.split("/").pop();
            fileName.includes(".") ? fileName.split(".").pop() : "";
            common_vendor.index.saveFile({
              tempFilePath: downloadRes.tempFilePath,
              filePath: `${common_vendor.index.env.USER_DATA_PATH}/${fileName}`,
              success: (saveRes) => {
                let savefileinfo = {
                  "name": item.name,
                  "term": item.term,
                  "major": item.major,
                  "download": item.download,
                  "type": item.type,
                  "localpath": saveRes.savedFilePath
                };
                this.localfile.unshift(savefileinfo);
                common_vendor.index.setStorageSync("savefileStorage", this.localfile);
                common_vendor.index.__f__("log", "at pages/document/download_layout.vue:169", "文件保存成功");
                common_vendor.index.openDocument({
                  filePath: saveRes.savedFilePath,
                  showMenu: true,
                  success: () => {
                    common_vendor.index.__f__("log", "at pages/document/download_layout.vue:174", "打开文档成功");
                  },
                  fail: (err) => {
                    common_vendor.index.__f__("error", "at pages/document/download_layout.vue:177", "打开文件失败:", err);
                    common_vendor.index.showToast({
                      title: "无法打开文件",
                      icon: "error"
                    });
                  }
                });
              },
              fail: (err) => {
                common_vendor.index.__f__("error", "at pages/document/download_layout.vue:186", "保存文件失败:", err);
                common_vendor.index.openDocument({
                  filePath: downloadRes.tempFilePath,
                  showMenu: true,
                  success: () => {
                    common_vendor.index.__f__("log", "at pages/document/download_layout.vue:191", "打开文档成功");
                  },
                  fail: (err2) => {
                    common_vendor.index.__f__("error", "at pages/document/download_layout.vue:194", "打开文件失败:", err2);
                    common_vendor.index.showToast({
                      title: "无法打开文件",
                      icon: "error"
                    });
                  }
                });
              }
            });
          } else {
            common_vendor.index.__f__("error", "at pages/document/download_layout.vue:204", "下载失败，状态码:", downloadRes.statusCode);
            common_vendor.index.showToast({
              title: `下载失败 (${downloadRes.statusCode})`,
              icon: "error",
              duration: 2e3
            });
            this.$emit("download-fail", downloadRes);
          }
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/document/download_layout.vue:214", "下载请求失败:", err);
          if (err.errMsg.includes("url not in domain list")) {
            common_vendor.index.showToast({
              title: "域名未配置",
              icon: "error",
              duration: 2e3
            });
          } else if (err.errMsg.includes("request:fail")) {
            common_vendor.index.showToast({
              title: "网络请求失败",
              icon: "error",
              duration: 2e3
            });
          } else {
            common_vendor.index.showToast({
              title: "下载失败: " + err.errMsg,
              icon: "error"
            });
          }
          this.$emit("download-fail", err);
        },
        complete: () => {
          common_vendor.index.hideLoading();
        }
      });
      return downloadTask;
    },
    download(item) {
      if (this.localfile == "") {
        common_vendor.index.__f__("log", "at pages/document/download_layout.vue:243", "无本地文件");
        this.download_internet(item);
      } else {
        this.loalpath = pages_document_findMatchingItem.findLocalPathByItem(item, this.localfile);
        common_vendor.index.__f__("log", "at pages/document/download_layout.vue:247", this.localfile);
        common_vendor.index.openDocument({
          filePath: this.loalpath,
          showMenu: true,
          success: () => {
            common_vendor.index.__f__("log", "at pages/document/download_layout.vue:252", "打开本地文档成功");
          },
          fail: (err) => {
            common_vendor.index.__f__("error", "at pages/document/download_layout.vue:255", "打开文件失败:", err);
            this.download_internet(item);
          }
        });
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0,
    b: common_vendor.o(($event) => $options.toback()),
    c: common_vendor.t($data.title),
    d: common_vendor.f($data.downloadList, (item, k0, i0) => {
      return common_vendor.e({
        a: item.type == "pdf" || item.type == "PDF"
      }, item.type == "pdf" || item.type == "PDF" ? {
        b: common_assets._imports_1$2
      } : item.type == "doc" || item.type == "docx" || item.type == "DOC" || item.type == "DOCX" ? {
        d: common_assets._imports_2$3
      } : item.type == "xls" || item.type == "xlsx" || item.type == "XLS" || item.type == "XLSX" ? {
        f: common_assets._imports_3$1
      } : item.type == "zip" || item.type == "ZIP" ? {
        h: common_assets._imports_4
      } : item.type == "pptx" || item.type == "ppt" || item.type == "PPT" || item.type == "PPTX" ? {
        j: common_assets._imports_5
      } : {
        k: common_assets._imports_6
      }, {
        c: item.type == "doc" || item.type == "docx" || item.type == "DOC" || item.type == "DOCX",
        e: item.type == "xls" || item.type == "xlsx" || item.type == "XLS" || item.type == "XLSX",
        g: item.type == "zip" || item.type == "ZIP",
        i: item.type == "pptx" || item.type == "ppt" || item.type == "PPT" || item.type == "PPTX",
        l: common_vendor.t(item.name),
        m: common_vendor.t(item.term),
        n: common_vendor.t(item.major),
        o: common_vendor.t(item.type),
        p: common_vendor.o(($event) => $options.download(item))
      });
    }),
    e: common_assets._imports_7,
    f: common_vendor.o(() => {
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
_sfc_main.__runtimeHooks = 6;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/document/download_layout.js.map
