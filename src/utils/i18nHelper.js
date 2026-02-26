// utils/i18nHelper.js
export async function loadLocaleMessages() {
  // 使用 Vite 的 glob 功能动态导入所有国际化文件
  const localeFiles = import.meta.glob("../../locales/**/*.json", {
    eager: true,
  });
  const messages = {};

  for (const [path, module] of Object.entries(localeFiles)) {
    // 提取语言代码 (如 en, zh)
    const pathParts = path.split("/");
    const locale = pathParts[pathParts.indexOf("locales") + 1];

    if (!messages[locale]) {
      messages[locale] = {};
    }

    // 根据路径决定层级结构
    if (path.includes("/components/")) {
      Object.assign(messages[locale], {
        components: {
          ...messages[locale].components,
          ...module.default,
        },
      });
    } else if (path.includes("/pages/")) {
      const fileName = path.split("/").pop().replace(".json", "");
      Object.assign(messages[locale], {
        pages: {
          ...messages[locale].pages,
          [fileName]: module.default,
        },
      });
    } else {
      // 处理根目录下的通用文件
      Object.assign(messages[locale], module.default);
    }
  }

  return messages;
}
