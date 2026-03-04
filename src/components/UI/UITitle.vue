<script setup lang="ts">
    import { computed } from 'vue';

    type TitleTag = 'h1' | 'h2' | 'h3' | 'h4';
    type TitleSize = 'small' | 'medium' | 'large';
    type TitleAlign = 'left' | 'center' | 'right';

    interface TitleProps {
        text?: string;
        tag?: TitleTag;
        size?: TitleSize;
        align?: TitleAlign;
        weight?: 400 | 500 | 600 | 700 | 800;
        color?: string;
        uppercase?: boolean;
    }

    const props = withDefaults(defineProps<TitleProps>(), {
        text: '',
        tag: 'h1',
        size: 'large',
        align: 'left',
        weight: 800,
        color: 'var(--titleColor)',
        uppercase: false
    });

    const titleTag = computed(() => props.tag);
</script>

<template>
    <component
        :is="titleTag"
        class="ui-title"
        :class="[
            `ui-title--size-${props.size}`,
            `ui-title--align-${props.align}`,
            { 'ui-title--uppercase': props.uppercase }
        ]"
        :style="{ color: props.color, fontWeight: String(props.weight) }"
    >
        <slot>{{ props.text }}</slot>
    </component>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .ui-title {
        color: var(--titleColor);

        &--uppercase {
            text-transform: uppercase;
        }

        &--align-left {
            text-align: left;
        }

        &--align-center {
            text-align: center;
        }

        &--align-right {
            text-align: right;
        }

        &--size-small {
            @include adaptive-font(20, 16);
        }

        &--size-medium {
            @include adaptive-font(30, 22);
        }

        &--size-large {
            @include adaptive-font(42, 28);
        }
    }
</style>
