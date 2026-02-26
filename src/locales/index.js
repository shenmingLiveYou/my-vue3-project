import { createI18n } from "vue-i18n";

// 初始空消息对象
const messages = {
  en: {},
  zh: {},
};

const i18n = createI18n({
  legacy: false, // 使用 Composition API 模式
  locale: "en", // 设置语言
  fallbackLocale: "en", // 回退语言
  messages,
  globalInjection: true, // 允许全局使用 $t
  datetimeFormats: {
    en: {
      short: {
        year: "numeric",
        month: "short",
        day: "numeric",
      },
    },
    zh: {
      short: {
        year: "numeric",
        month: "short",
        day: "numeric",
      },
    },
  },
  numberFormats: {
    en: {
      currency: {
        style: "currency",
        currency: "USD",
      },
    },
    zh: {
      currency: {
        style: "currency",
        currency: "CNY",
      },
    },
  },
});

// 动态加载组件国际化
const loadComponentLocales = async (componentNames) => {
  for (const componentName of componentNames) {
    try {
      // 处理嵌套路径，将路径转换为对象结构
      const createNestedObject = (path, value) => {
        const parts = path.split("/");
        const obj = {};
        let current = obj;

        for (let i = 0; i < parts.length - 1; i++) {
          current[parts[i]] = {};
          current = current[parts[i]];
        }

        current[parts[parts.length - 1]] = value;
        return obj;
      };

      // 动态构建导入路径，处理任意深度的嵌套路径
      let enModule, zhModule;

      // 解析组件路径，构建导入路径
      const parts = componentName.split("/");
      const fileName = parts.pop();
      const dirPath = parts.join("/");

      // 根据路径深度构建导入语句
      if (dirPath) {
        // 有嵌套目录
        enModule = await import(`./en/components/${dirPath}/${fileName}.json`);
        zhModule = await import(`./zh/components/${dirPath}/${fileName}.json`);
      } else {
        // 没有嵌套目录
        enModule = await import(`./en/components/${fileName}.json`);
        zhModule = await import(`./zh/components/${fileName}.json`);
      }

      // 注册到 i18n 实例中
      i18n.global.mergeLocaleMessage(
        "en",
        createNestedObject(componentName, enModule.default)
      );
      i18n.global.mergeLocaleMessage(
        "zh",
        createNestedObject(componentName, zhModule.default)
      );
    } catch (error) {
      console.warn(
        `Failed to load locale files for component: ${componentName}`,
        error
      );
    }
  }
};

// 动态加载页面国际化
const loadPageLocales = async (pageNames) => {
  for (const pageName of pageNames) {
    try {
      // 动态导入英文和中文国际化文件
      const enModule = await import(`./en/pages/${pageName}.json`);
      const zhModule = await import(`./zh/pages/${pageName}.json`);

      // 注册到 i18n 实例中
      i18n.global.mergeLocaleMessage("en", {
        pages: {
          ...i18n.global.getLocaleMessage("en").pages,
          [pageName]: enModule.default,
        },
      });
      i18n.global.mergeLocaleMessage("zh", {
        pages: {
          ...i18n.global.getLocaleMessage("zh").pages, // 合并已有的页面消息
          [pageName]: zhModule.default, // 添加新的页面消息
        },
      });
    } catch (error) {
      console.warn(`Failed to load locale files for page: ${pageName}`, error);
    }
  }
};

export default i18n;
export { loadComponentLocales, loadPageLocales };
