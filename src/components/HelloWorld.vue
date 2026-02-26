<script setup>
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { loadComponentLocales } from '../locales'
const { t } = useI18n()
const count = ref(0)
const isLocalesLoaded = ref(false)

defineProps({
  msg: String,
})

onMounted(async () => {
  // 动态加载组件国际化
  await loadComponentLocales(['hello'])
  isLocalesLoaded.value = true
})
</script>

<template>
  <h1>{{ msg }}</h1>

  <div class="card" v-if="isLocalesLoaded">
    <button type="button" @click="count++">count is {{ count }}</button>
    <p>
      {{ t('hello.edit_text') }}
      <code>components/HelloWorld.vue</code> {{ t('hello.hmr_text') }}
    </p>
  </div>

  <p v-if="isLocalesLoaded">
    {{ t('hello.check_out') }}
    <a href="https://vuejs.org/guide/quick-start.html#local" target="_blank">{{ t('hello.official_starter') }}</a>,
    the official Vue + Vite starter
  </p>
  <p v-if="isLocalesLoaded">
    {{ t('hello.learn_more') }}
    <a href="https://vuejs.org/guide/scaling-up/tooling.html#ide-support" target="_blank">{{ t('hello.docs_guide')
    }}</a>.
  </p>
  <p class="read-the-docs" v-if="isLocalesLoaded">{{ t('hello.click_logos') }}</p>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>