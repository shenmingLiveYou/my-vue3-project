<template>
    <div v-if="isLocalesLoaded">
        <div class="container">
            <!-- 语言切换 -->
            <div class="lang-switch">
                <button v-for="lang in langs" :key="lang.code" @click="setLocale(lang.code)"
                    :class="['lang-btn', { active: locale === lang.code }]">
                    {{ lang.name }}
                </button>
            </div>

            <!-- 标题区 -->
            <h1>{{ t('pages.detail.title') }}</h1>
            <p class="subtitle">{{ t('pages.detail.subtitle') }}</p>

            <!-- 基础翻译 -->
            <div class="card">
                <h3>📝 {{ t('pages.detail.sections.basic') }}</h3>
                <div class="row">
                    <span class="label">{{ t('pages.detail.labels.greeting') }}</span>
                    <span class="value">{{ t('pages.detail.greeting', { name: username }) }}</span>
                </div>
                <div class="row">
                    <span class="label">{{ t('pages.detail.labels.currentLang') }}</span>
                    <span class="value highlight">{{ t('pages.detail.language') }}</span>
                </div>
            </div>

            <!-- 日期数字 -->
            <div class="card">
                <h3>📊 {{ t('pages.detail.sections.format') }}</h3>
                <div class="row">
                    <span class="label">{{ t('pages.detail.labels.date') }}</span>
                    <span class="value">{{ d(new Date(), 'short') }}</span>
                </div>
                <div class="row">
                    <span class="label">{{ t('pages.detail.labels.currency') }}</span>
                    <span class="value">{{ n(9999.99, 'currency') }}</span>
                </div>
            </div>

            <!-- 交互演示 -->
            <div class="card">
                <h3>⚡ {{ t('pages.detail.sections.interactive') }}</h3>
                <div class="input-group">
                    <label class="label">{{ t('pages.detail.labels.yourName') }}</label>
                    <input v-model="username" :placeholder="t('pages.detail.placeholders.name')">
                </div>
                <div class="result">
                    {{ t('pages.detail.welcome', { name: username || t('pages.detail.placeholders.guest') }) }}
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { loadPageLocales } from '@/locales'
import { onMounted, ref } from 'vue'

const { t, d, n, locale } = useI18n()
const username = ref('')
const isLocalesLoaded = ref(false)

const langs = [
    { code: 'en', name: 'English' },
    { code: 'zh', name: '中文' }
]

const setLocale = (lang) => {
    locale.value = lang
}

// 动态加载页面国际化
onMounted(async () => {
    await loadPageLocales(['detail'])
    isLocalesLoaded.value = true
})
</script>

<style lang="scss" scoped>
body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: #f5f5f5;
    padding: 20px;
}

.container {
    max-width: 800px;
    margin: 0 auto;
    background: white;
    border-radius: 12px;
    padding: 30px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.lang-switch {
    display: flex;
    gap: 10px;
    margin-bottom: 30px;
    justify-content: center;
}

.lang-btn {
    padding: 8px 20px;
    border: 2px solid #ddd;
    background: white;
    border-radius: 20px;
    cursor: pointer;
    font-weight: 500;
    transition: all 0.3s;
}

.lang-btn:hover {
    border-color: #409eff;
}

.lang-btn.active {
    background: #409eff;
    color: white;
    border-color: #409eff;
}

h1 {
    color: #333;
    margin-bottom: 10px;
    font-size: 24px;
}

.subtitle {
    color: #666;
    margin-bottom: 30px;
}

.card {
    background: #f8f9fa;
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 20px;
}

.card h3 {
    color: #409eff;
    margin-bottom: 15px;
    font-size: 16px;
}

.row {
    display: flex;
    justify-content: space-between;
    padding: 10px 0;
    border-bottom: 1px solid #e0e0e0;
}

.row:last-child {
    border-bottom: none;
}

.label {
    color: #666;
    font-size: 14px;
}

.value {
    color: #333;
    font-weight: 500;
}

.highlight {
    color: #409eff;
}

.input-group {
    margin-top: 15px;
}

.input-group input {
    width: 100%;
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 6px;
    margin-top: 5px;
    font-size: 14px;
}

.result {
    margin-top: 15px;
    padding: 15px;
    background: #e3f2fd;
    border-radius: 6px;
    color: #1976d2;
    font-weight: 500;
}
</style>