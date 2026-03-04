<script setup lang="ts">
    interface InputProps {
        type: string;
        placeholder: string;
        label: string;
        modelValue?: string;
        error?: boolean;
    }

    const props = withDefaults(defineProps<InputProps>(), {
        type: 'text',
        placeholder: 'Password'
    });

    const emit = defineEmits<{
        (e: 'update:modelValue', value: string): void;
        (e: 'blur'): void;
    }>();

    const onInput = (event: Event): void => {
        emit('update:modelValue', (event.target as HTMLInputElement).value);
    };
</script>

<template>
    <div class="ui-input">
        <p class="ui-input__label">{{ props.label }}</p>
        <input
            class="ui-input__field"
            :class="{ 'ui-input__field--error': props.error }"
            :type="props.type"
            :placeholder="props.placeholder"
            :value="props.modelValue"
            @input="onInput"
            @blur="emit('blur')"
        />
    </div>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .ui-input {
        position: relative;
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: rem(10px);

        &__field {
            border: 1px solid var(--inputBorder);
            outline: none;
            background-color: var(--inputBg);
            height: 44px;
            width: 100%;
            padding: 0 rem(14px);
            color: var(--inputColor);
            @include adaptive-font(16, 14);
            border-radius: 12px;
            transition:
                border-color 0.2s ease,
                box-shadow 0.2s ease,
                background-color 0.2s ease;

            &::placeholder {
                color: var(--inputPlaceholderColor);
            }

            &:hover {
                border-color: var(--inputHoverBorder);
            }

            &:focus {
                border-color: var(--inputFocusBorder);
                box-shadow: 0 0 0 3px var(--inputFocusRing);
            }
        }

        &__field--error {
            border-color: var(--errorBorder);
        }

        &__label {
            @include adaptive-font(16, 14);
            font-weight: 600;
            color: var(--labelColor);
        }
    }
</style>
