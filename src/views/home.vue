<template>
    <HelloWorld msg="Vite + Vue" />
    <div v-if="isLocalesLoaded">
        <h1>{{ t('pages.home.title') }}</h1>
        <p>{{ t('pages.home.welcome') }}</p>
        <p>{{ t('pages.home.description') }}</p>
    </div>
</template>

<script setup>
import HelloWorld from '@/components/HelloWorld.vue'
import { useI18n } from 'vue-i18n'
import { loadPageLocales } from '@/locales'
import { onMounted, ref } from 'vue'

const { t } = useI18n()
const isLocalesLoaded = ref(false)

// 动态加载页面国际化
onMounted(async () => {
    await loadPageLocales(['home'])
    isLocalesLoaded.value = true
})
</script>

<style lang="scss" scoped></style>