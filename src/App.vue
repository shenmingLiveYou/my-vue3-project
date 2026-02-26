<script setup>
import { onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
// import { loadComponentLocales } from './locales'
const { locale } = useI18n()

const isLocalesLoaded = ref(false);

onMounted(async () => {
  // 动态加载组件国际化
  // await loadComponentLocales(['app'])
  isLocalesLoaded.value = true;
});

const changeLanguage = (lang) => {
  locale.value = lang;
};
</script>

<template>
  <div>
    <div v-if="isLocalesLoaded">
      <button @click="changeLanguage('en')">English</button>
      <button @click="changeLanguage('zh')">中文</button>
      <div>
        <router-link to="/">index</router-link> |
        <router-link to="/home">Home</router-link> |
        <router-link to="/about">About</router-link> |
        <router-link to="/test">Test</router-link> |
        <router-link to="/detail">Detail</router-link>
      </div>
    </div>
    <router-view />
  </div>
</template>

<style scoped>
button {
  margin: 10px;
  padding: 8px 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
  background: #fff;
  cursor: pointer;
}

button:disabled {
  background: #f5f5f5;
  cursor: not-allowed;
}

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
