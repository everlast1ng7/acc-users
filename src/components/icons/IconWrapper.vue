<script setup lang="ts">
    import { computed, type CSSProperties, type SVGAttributes } from 'vue';
    import type { IconType, IconSize } from '@/static/icons/interfaces';
    import { iconConfigs } from '@/static/icons/interfaces';

    interface IconWrapperProps {
        type?: IconType;
        size?: IconSize;
        width?: SVGAttributes['width'];
        height?: SVGAttributes['height'];
        color?: SVGAttributes['fill'];
        hoverColor?: string;
        clickable?: boolean;
        disabled?: boolean;
    }

    const props = withDefaults(defineProps<IconWrapperProps>(), {
        type: 'default',
        size: 'medium',
        color: undefined,
        hoverColor: undefined,
        width: undefined,
        height: undefined,
        clickable: true,
        disabled: false
    });

    const toCssSize = (value: SVGAttributes['width'] | SVGAttributes['height']): string => {
        if (typeof value === 'number') {
            return `${value}px`;
        }

        return value ?? 'auto';
    };

    const iconStyles = computed<CSSProperties>(() => {
        const preset = iconConfigs[props.type];
        const dimensions = preset.dimensions[props.size];

        return {
            width: toCssSize(props.width ?? dimensions.width),
            height: toCssSize(props.height ?? dimensions.height),
            '--icon-color': (props.color ?? preset.color) as string,
            '--icon-hover-color': props.hoverColor ?? preset.hoverColor
        } as CSSProperties;
    });

    const iconClasses = computed(() => ({
        'is-clickable': props.clickable && !props.disabled,
        'is-disabled': props.disabled
    }));
</script>

<template>
    <span class="icon-wrapper" :class="iconClasses" :style="iconStyles">
        <slot></slot>
    </span>
</template>

<style scoped lang="scss">
    .icon-wrapper {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        line-height: 0;
        color: var(--icon-color);
        transition:
            color 0.2s ease,
            opacity 0.2s ease,
            transform 0.2s ease;

        :deep(svg) {
            width: 100%;
            height: 100%;
            fill: currentColor;
            transition: transform 0.2s ease;
        }

        &.is-clickable {
            cursor: pointer;

            &:hover {
                color: var(--icon-hover-color);
                transform: translateY(-1px);

                :deep(svg) {
                    transform: scale(1.04);
                }
            }

            &:active {
                transform: translateY(0);
            }
        }

        &.is-disabled {
            opacity: 0.5;
            pointer-events: none;
        }
    }
</style>
