// D:/Code/CityKnow/node_modules/@dcloudio/uni-ui/lib/uni-popup/popup.js
var popup_default = {
  data() {
    return {};
  },
  created() {
    this.popup = this.getParent();
  },
  methods: {
    /**
     * 获取父元素实例
     */
    getParent(name = "uniPopup") {
      let parent = this.$parent;
      let parentName = parent.$options.name;
      while (parentName !== name) {
        parent = parent.$parent;
        if (!parent)
          return false;
        parentName = parent.$options.name;
      }
      return parent;
    }
  }
};
export {
  popup_default as default
};
//# sourceMappingURL=@dcloudio_uni-ui_lib_uni-popup_popup__js.js.map
