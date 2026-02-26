<template>
    <div>
        <h2>{{ t('test.demo.title') }}</h2>
        <p>{{ t('test.demo.message') }}</p>
    </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<style lang="scss" scoped></style>