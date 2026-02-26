<template>
    <div v-if="isLocalesLoaded">
        <h1>{{ t('pages.about.title') }}</h1>
        <h2>{{ t('pages.about.about') }}</h2>
        <p>{{ t('pages.about.description') }}</p>
    </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { loadPageLocales } from '@/locales'
import { onMounted, ref } from 'vue'

const { t } = useI18n()
const isLocalesLoaded = ref(false)

// 动态加载页面国际化
onMounted(async () => {
    await loadPageLocales(['about'])
    isLocalesLoaded.value = true
})
</script>

<style lang="scss" scoped></style>