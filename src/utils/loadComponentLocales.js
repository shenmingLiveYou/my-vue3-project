// 自动加载组件的国际化文件
export async function loadComponentLocales(i18n, componentNames) {
  for (const componentName of componentNames) {
    try {
      // 动态导入英文和中文国际化文件
      const enModule = await import(
        `../locales/en/components/${componentName}.json`
      );
      const zhModule = await import(
        `../locales/zh/components/${componentName}.json`
      );

      // 注册到 i18n 实例中
      i18n.global.mergeLocaleMessage("en", {
        [componentName]: enModule.default,
      });
      i18n.global.mergeLocaleMessage("zh", {
        [componentName]: zhModule.default,
      });
    } catch (error) {
      console.warn(
        `Failed to load locale files for component: ${componentName}`,
        error
      );
    }
  }
}
