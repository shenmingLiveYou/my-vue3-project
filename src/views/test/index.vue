<template>
    <div v-if="isLocalesLoaded">
        <h1>{{ t('pages.test.title') }}</h1>
        <p>{{ t('pages.test.description') }}</p>
        <mian-component />
        <demo-component />
    </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { loadPageLocales, loadComponentLocales } from '@/locales'
import { onMounted, ref } from 'vue'
import MianComponent from './components/mian.vue'
import DemoComponent from './components/demo.vue'

const { t } = useI18n()
const isLocalesLoaded = ref(false)

// 动态加载页面和组件国际化
onMounted(async () => {
    await loadPageLocales(['test'])
    await loadComponentLocales(['test/mian'])
    await loadComponentLocales(['test/demo'])
    isLocalesLoaded.value = true
})
</script>

<style lang="scss" scoped></style>