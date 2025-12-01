"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      documentTypes: [
        {
          label: "复习资料",
          value: "study"
        },
        {
          label: "各类表格",
          value: "form"
        },
        {
          label: "通知文件",
          value: "notice"
        }
      ],
      termOptions: [],
      selectedType: "",
      selectedTypeLabel: "",
      selectedTerm: "",
      selectedFile: null,
      fileName: "",
      subject: "",
      major: ""
    };
  },
  computed: {
    canUpload() {
      if (!this.selectedType || !this.selectedFile || !this.fileName || !this.selectedTerm) {
        return false;
      }
      if (this.selectedType === "study") {
        return this.subject && this.major;
      }
      if (this.selectedType === "form" || this.selectedType === "notice") {
        return this.major;
      }
      return false;
    }
  },
  mounted() {
    this.generateTermOptions();
  },
  methods: {
    goBack() {
      common_vendor.index.navigateBack({
        delta: 1
      });
    },
    generateTermOptions() {
      const currentDate = /* @__PURE__ */ new Date();
      const currentYear = currentDate.getFullYear();
      const currentMonth = currentDate.getMonth() + 1;
      this.termOptions = [];
      if (currentMonth < 9) {
        this.termOptions.push(`${currentYear - 1}-${currentYear}-1`);
        this.termOptions.push(`${currentYear - 1}-${currentYear}-2`);
        for (let i = 1; i < 5; i++) {
          this.termOptions.push(`${currentYear - 1 - i}-${currentYear - i}-2`);
          this.termOptions.push(`${currentYear - 1 - i}-${currentYear - i}-1`);
        }
        this.selectedTerm = `${currentYear}-${currentYear + 1}-2`;
      } else {
        this.termOptions.push(`${currentYear}-${currentYear + 1}-1`);
        this.termOptions.push(`${currentYear - 1}-${currentYear}-2`);
        this.termOptions.push(`${currentYear - 1}-${currentYear}-1`);
        for (let i = 1; i < 5; i++) {
          this.termOptions.push(`${currentYear - 1 - i}-${currentYear - i}-2`);
          this.termOptions.push(`${currentYear - 1 - i}-${currentYear - i}-1`);
        }
        this.selectedTerm = `${currentYear}-${currentYear + 1}-1`;
      }
    },
    onTypeChange(e) {
      const selectedIndex = e.detail.value;
      this.selectedType = this.documentTypes[selectedIndex].value;
      this.selectedTypeLabel = this.documentTypes[selectedIndex].label;
      this.selectedFile = null;
      this.fileName = "";
      this.selectedTerm = "";
      this.subject = "";
      this.major = "";
    },
    onTermChange(e) {
      const selectedIndex = e.detail.value;
      this.selectedTerm = this.termOptions[selectedIndex];
    },
    selectFile() {
      common_vendor.wx$1.chooseMessageFile({
        count: 1,
        type: "file",
        success: (res) => {
          const file = res.tempFiles[0];
          if (file) {
            if (this.isValidFileType(file)) {
              this.selectedFile = file;
              this.fileName = file.name.split(".")[0];
            } else {
              common_vendor.index.showToast({
                title: "不支持的文件类型",
                icon: "none"
              });
            }
          }
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/document/uploadfile.vue:236", "File selection failed:", err);
          common_vendor.index.showToast({
            title: "文件选择失败",
            icon: "none"
          });
        }
      });
    },
    isValidFileType(file) {
      const allowedTypes = [
        "application/vnd.ms-excel",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "application/vnd.ms-powerpoint",
        "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "application/zip",
        "application/x-zip-compressed",
        "application/pdf"
      ];
      const allowedExtensions = ["xls", "xlsx", "ppt", "pptx", "doc", "docx", "zip", "pdf"];
      if (allowedTypes.includes(file.type)) {
        return true;
      }
      const extension = file.name.split(".").pop().toLowerCase();
      return allowedExtensions.includes(extension);
    },
    uploadFile() {
      if (!this.canUpload) {
        common_vendor.index.showToast({
          title: "请填写完整信息",
          icon: "none"
        });
        return;
      }
      const app = getApp();
      const baseUrl = app.globalData.baseUrl || "https://www.lemonscloud.cn";
      common_vendor.index.uploadFile({
        url: baseUrl + "/data/upload_document.php",
        filePath: this.selectedFile.path,
        name: "file",
        formData: {
          "type": this.selectedType,
          "name": this.fileName,
          "term": this.selectedTerm,
          "subject": this.subject,
          "major": this.major
        },
        success: (res) => {
          let data;
          try {
            data = JSON.parse(res.data);
          } catch (e) {
            common_vendor.index.__f__("error", "at pages/document/uploadfile.vue:331", "Failed to parse response data:", res.data);
            common_vendor.index.showToast({
              title: "服务器响应解析失败",
              icon: "none"
            });
            return;
          }
          if (data.success) {
            common_vendor.index.showToast({
              title: "上传成功",
              icon: "success"
            });
            this.selectedType = "";
            this.selectedTypeLabel = "";
            this.selectedTerm = "";
            this.selectedFile = null;
            this.fileName = "";
            this.subject = "";
            this.major = "";
          } else {
            common_vendor.index.showToast({
              title: data.message || "上传失败",
              icon: "none"
            });
          }
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/document/uploadfile.vue:361", "Upload failed:", err);
          common_vendor.index.showToast({
            title: "网络错误，请重试",
            icon: "none"
          });
        }
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_assets._imports_0$4,
    b: common_vendor.o((...args) => $options.goBack && $options.goBack(...args)),
    c: common_vendor.t($data.selectedTypeLabel || "请选择文件类型"),
    d: $data.documentTypes,
    e: common_vendor.o((...args) => $options.onTypeChange && $options.onTypeChange(...args)),
    f: $data.selectedType
  }, $data.selectedType ? common_vendor.e({
    g: !$data.selectedFile
  }, !$data.selectedFile ? {} : {
    h: common_vendor.t($data.selectedFile.name)
  }, {
    i: common_vendor.o((...args) => $options.selectFile && $options.selectFile(...args))
  }) : {}, {
    j: $data.selectedFile && $data.selectedType
  }, $data.selectedFile && $data.selectedType ? {
    k: $data.fileName,
    l: common_vendor.o(($event) => $data.fileName = $event.detail.value)
  } : {}, {
    m: $data.selectedFile && $data.selectedType
  }, $data.selectedFile && $data.selectedType ? {
    n: common_vendor.t($data.selectedTerm || "请选择学期"),
    o: $data.termOptions,
    p: common_vendor.o((...args) => $options.onTermChange && $options.onTermChange(...args))
  } : {}, {
    q: $data.selectedType === "study" && $data.selectedFile
  }, $data.selectedType === "study" && $data.selectedFile ? {
    r: $data.subject,
    s: common_vendor.o(($event) => $data.subject = $event.detail.value)
  } : {}, {
    t: $data.selectedType === "study" && $data.selectedFile
  }, $data.selectedType === "study" && $data.selectedFile ? {
    v: $data.major,
    w: common_vendor.o(($event) => $data.major = $event.detail.value)
  } : {}, {
    x: ($data.selectedType === "form" || $data.selectedType === "notice") && $data.selectedFile
  }, ($data.selectedType === "form" || $data.selectedType === "notice") && $data.selectedFile ? {
    y: $data.major,
    z: common_vendor.o(($event) => $data.major = $event.detail.value)
  } : {}, {
    A: common_vendor.o((...args) => $options.uploadFile && $options.uploadFile(...args)),
    B: !$options.canUpload,
    C: !$options.canUpload ? 1 : ""
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-6ab617a8"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/document/uploadfile.js.map
