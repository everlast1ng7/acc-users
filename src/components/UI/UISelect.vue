<script setup lang="ts">
    interface SelectInputProps {
        placeholder: string;
        options: string[];
        label: string;
        modelValue?: string | null;
        error?: boolean;
    }

    const props = withDefaults(defineProps<SelectInputProps>(), {
        placeholder: 'Select'
    });

    const emit = defineEmits<{
        (e: 'update:modelValue', value: string | null): void;
        (e: 'change'): void;
    }>();

    const onChange = (event: Event): void => {
        const selectedValue = (event.target as HTMLSelectElement).value || null;
        emit('update:modelValue', selectedValue);
        emit('change');
    };
</script>

<template>
    <div class="ui-select">
        <p class="ui-select__label">{{ props.label }}</p>
        <select
            class="ui-select__field"
            :class="{ 'ui-select__field--error': props.error }"
            :value="props.modelValue ?? ''"
            @change="onChange"
        >
            <option disabled value="">{{ props.placeholder }}</option>
            <option v-for="option in props.options" :key="option" :value="option">
                {{ option }}
            </option>
        </select>
    </div>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .ui-select {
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
            padding-left: rem(14px);
            padding-right: rem(30px);
            color: var(--inputColor);
            @include adaptive-font(16, 14);
            border-radius: 12px;
            appearance: none;
            transition:
                border-color 0.2s ease,
                box-shadow 0.2s ease,
                background-color 0.2s ease;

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
