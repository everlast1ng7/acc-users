<script setup lang="ts">
    interface WarningMessageProps {
        text: string;
    }

    const props = withDefaults(defineProps<WarningMessageProps>(), {
        text: ''
    });
</script>

<template>
    <div class="warning-message">
        <slot></slot>
        <p class="warning-message__text">{{ props.text }}</p>
    </div>
</template>

<style scoped lang="scss">
    @import '../../../assets/styles/index.scss';

    .warning-message {
        width: 100%;
        display: flex;
        align-items: center;
        gap: rem(12px);
        padding: rem(12px) rem(14px);
        background-color: var(--warningBannerBg);
        border: 1px solid var(--warningBannerBorder);
        border-radius: 14px;
        position: relative;

        &::before {
            content: '';
            width: 4px;
            align-self: stretch;
            border-radius: 20px;
            background: linear-gradient(
                180deg,
                var(--warningBannerAccentStart) 0%,
                var(--warningBannerAccentEnd) 100%
            );
        }

        &__text {
            @include adaptive-font(16, 14);
            color: var(--warningBannerText);
        }
    }
</style>
