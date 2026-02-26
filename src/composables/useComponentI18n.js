import { computed } from "vue";
import { useI18n } from "vue-i18n";

export function useComponentI18n(componentNamespace) {
  const { t, locale } = useI18n();

  // 创建带命名空间的翻译函数
  const ct = computed(() => (key, params) => {
    return t(`${componentNamespace}.${key}`, params);
  });

  return {
    ct,
    locale,
    t,
  };
}
