<script setup lang="ts">
    import IconCloseEye from '@/components/icons/IconCloseEye.vue';
    import IconOpenEye from '@/components/icons/IconOpenEye.vue';

    import { ref, computed } from 'vue';

    interface PasswordInputProps {
        placeholder: string;
        type?: string;
        label: string;
        modelValue?: string;
        error?: boolean;
        disabled?: boolean;
    }

    const props = withDefaults(defineProps<PasswordInputProps>(), {
        type: 'password',
        placeholder: 'Password'
    });

    const emit = defineEmits<{
        (e: 'update:modelValue', value: string): void;
        (e: 'blur'): void;
    }>();

    const isPasswordVisible = ref<boolean>(false);

    const togglePasswordVisibility = (): void => {
        isPasswordVisible.value = !isPasswordVisible.value;
    };

    const resolvedInputType = computed(() =>
        props.type === 'password' && !isPasswordVisible.value ? 'password' : 'text'
    );
</script>

<template>
    <div class="ui-password-input">
        <p class="ui-password-input__label">{{ props.label }}</p>
        <input
            class="ui-password-input__field"
            :class="{ 'ui-password-input__field--error': props.error }"
            :type="resolvedInputType"
            :placeholder="props.placeholder"
            :value="props.modelValue"
            :disabled="props.disabled"
            @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
            @blur="emit('blur')"
        />
        <div class="ui-password-input__toggle" @click="togglePasswordVisibility">
            <icon-close-eye type="primary" v-if="isPasswordVisible"></icon-close-eye>
            <icon-open-eye type="primary" v-else></icon-open-eye>
        </div>
    </div>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .ui-password-input {
        position: relative;
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: rem(10px);

        &__toggle {
            position: absolute;
            right: 12px;
            bottom: 10px;
            width: 24px;
            height: 24px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            color: var(--iconMutedColor);
            transition:
                color 0.2s ease,
                transform 0.2s ease;

            &:hover {
                color: var(--iconMutedHoverColor);
                transform: scale(1.04);
            }
        }

        &__field {
            border: 1px solid var(--inputBorder);
            outline: none;
            background-color: var(--inputBg);
            height: 44px;
            width: 100%;
            padding-left: rem(14px);
            padding-right: rem(40px);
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
