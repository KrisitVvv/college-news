"use strict";
const common_vendor = require("../../common/vendor.js");
function findLocalPathByItem(remoteItem, localItems) {
  common_vendor.index.__f__("log", "at pages/document/findMatchingItem.js:2", "查找匹配项，远程项:", remoteItem);
  common_vendor.index.__f__("log", "at pages/document/findMatchingItem.js:3", "本地项列表:", localItems);
  if (!Array.isArray(localItems)) {
    common_vendor.index.__f__("error", "at pages/document/findMatchingItem.js:6", "localItems不是数组:", localItems);
    return null;
  }
  const processedRemoteItem = processItem(remoteItem);
  const processedLocalItems = localItems.map(processItem);
  for (let i = 0; i < processedLocalItems.length; i++) {
    const localItem = processedLocalItems[i];
    const isMatch = isItemMatch(processedRemoteItem, localItem);
    common_vendor.index.__f__("log", "at pages/document/findMatchingItem.js:18", `比较远程项与本地项[${i}]:`, isMatch);
    if (isMatch) {
      common_vendor.index.__f__("log", "at pages/document/findMatchingItem.js:20", "找到匹配项，localpath:", localItem.localpath);
      return localItem.localpath;
    }
  }
  common_vendor.index.__f__("log", "at pages/document/findMatchingItem.js:25", "未找到匹配项");
  return null;
}
function isItemMatch(remoteItem, localItem) {
  const localFields = Object.keys(localItem).filter((key) => key !== "localpath");
  return localFields.every((field) => {
    if (typeof remoteItem[field] === "string" && typeof localItem[field] === "string") {
      const cleanRemote = cleanString(remoteItem[field]);
      const cleanLocal = cleanString(localItem[field]);
      return cleanRemote === cleanLocal;
    }
    return remoteItem[field] === localItem[field];
  });
}
function cleanString(str) {
  str = str.replace(/[\u200B-\u200D\uFEFF]/g, "");
  return str.trim().toLowerCase();
}
function processItem(item) {
  const processed = { ...item };
  for (const key in processed) {
    if (typeof processed[key] === "string") {
      processed[key] = cleanString(processed[key]);
    }
  }
  return processed;
}
exports.findLocalPathByItem = findLocalPathByItem;
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/document/findMatchingItem.js.map
