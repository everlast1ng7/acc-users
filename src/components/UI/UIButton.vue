<script setup lang="ts">
    type ButtonVariant = 'primary' | 'secondary';
    type ButtonSize = 'small' | 'medium' | 'large';
    type NativeButtonType = 'button' | 'submit' | 'reset';

    interface ButtonProps {
        label?: string;
        variant?: ButtonVariant;
        size?: ButtonSize;
        nativeType?: NativeButtonType;
        disabled?: boolean;
        ariaLabel?: string;
    }

    const props = withDefaults(defineProps<ButtonProps>(), {
        label: '',
        variant: 'primary',
        size: 'medium',
        nativeType: 'button',
        disabled: false,
        ariaLabel: ''
    });

    const emit = defineEmits<{
        (e: 'click', event: MouseEvent): void;
    }>();

    const onButtonClick = (event: MouseEvent): void => {
        if (props.disabled) return;
        emit('click', event);
    };
</script>

<template>
    <button
        class="ui-button"
        :class="[`ui-button--variant-${props.variant}`, `ui-button--size-${props.size}`]"
        :type="props.nativeType"
        :disabled="props.disabled"
        :aria-label="props.ariaLabel || props.label"
        @click="onButtonClick"
    >
        <slot name="left" />
        <slot>
            <span>{{ props.label }}</span>
        </slot>
        <slot name="right" />
    </button>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .ui-button {
        min-width: 44px;
        height: 44px;
        padding: 0 rem(16px);
        background-color: var(--addButtonBg);
        border: 1px solid var(--addButtonBorder);
        border-radius: 12px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: rem(8px);
        cursor: pointer;
        transition:
            background-color 0.2s ease,
            color 0.2s ease,
            border-color 0.2s ease,
            transform 0.2s ease,
            box-shadow 0.2s ease;
        font-size: rem(16px);
        font-weight: 600;
        color: var(--addButtonText);
        box-shadow: var(--shadowButton);

        &:hover {
            background-color: var(--addButtonHoverBg);
            color: var(--addButtonTextHover);
            transform: translateY(-1px);
            box-shadow: var(--shadowButtonHover);
        }

        &:active {
            transform: translateY(0);
            box-shadow: var(--shadowButtonActive);
        }

        &:disabled {
            opacity: 0.55;
            cursor: not-allowed;
            transform: none;
            box-shadow: none;
        }

        &--size-small {
            min-width: 32px;
            height: 32px;
            font-size: rem(14px);
        }

        &--size-large {
            min-width: 48px;
            height: 48px;
            font-size: rem(18px);
        }

        &--variant-secondary {
            background-color: var(--surfaceBg);
            border-color: var(--surfaceBorder);
            color: var(--textPrimary);
            box-shadow: var(--shadowSecondaryButton);

            &:hover {
                background-color: var(--surfaceHoverBg);
                border-color: var(--surfaceBorderActive);
                color: var(--titleColor);
            }
        }
    }
</style>
