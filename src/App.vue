<script setup lang="ts">
    import UIToast from '@/components/UI/UIToast.vue';
</script>

<template>
    <div class="app">
        <router-view></router-view>
        <UIToast position="top-right" />
    </div>
</template>

<style lang="scss"></style>
