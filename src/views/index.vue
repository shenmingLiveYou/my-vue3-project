<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import gsap from 'gsap';
import { useI18n } from 'vue-i18n';
import { useComponentI18n } from '@/composables/useComponentI18n'
import { loadComponentLocales } from '@/locales'
import { useRouter } from 'vue-router';
const { locale } = useI18n()
const router = useRouter();
// 使用组件特定的国际化
const { ct, t } = useComponentI18n('app')
const mainDiv = ref(null);
const isLocalesLoaded = ref(false);

onMounted(async () => {
    // 动态加载组件国际化
    await loadComponentLocales(['app', 'hello'])
    isLocalesLoaded.value = true;
    toggleTimeline();
});

const toggleTimeline = () => {
    const tl = gsap.timeline();
    const boxs = gsap.utils.toArray('.box');
    tl.to(boxs[0], { x: 120, rotation: 360, duration: 1 }).to(boxs[1], { x: -120, rotation: -360, duration: 1 });
}
const changeLanguage = (lang) => {
    locale.value = lang;
};
onUnmounted(() => {
    toggleTimeline();
});
</script>

<template>
    <div ref="mainDiv">
        <div class="box" target="_blank">
            <img src="/vite.svg" class="logo" alt="Vite logo" />
        </div>
        <div class="box" target="_blank">
            <img src="@/assets/vue.svg" class="logo vue" alt="Vue logo" />
        </div>
    </div>
    <div v-if="isLocalesLoaded">
        <p>{{ ct('greeting') }}</p>
    </div>
    <div v-if="isLocalesLoaded">
        <p>{{ ct('greeting') }}</p>
        <button @click="changeLanguage('en')">English</button>
        <button @click="changeLanguage('zh')">中文</button>
        <div>
            <router-link to="/">Home</router-link> |
            <router-link to="/about">About</router-link> |
            <router-link to="/test">Test</router-link> |
            <span @click="router.push('/detail')">Detail</span>
        </div>
    </div>
</template>

<style scoped>
.logo {
    height: 6em;
    padding: 1.5em;
    will-change: filter;
    transition: filter 300ms;
}

.logo:hover {
    filter: drop-shadow(0 0 2em #646cffaa);
}

.logo.vue:hover {
    filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
