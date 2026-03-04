<script setup lang="ts">
    import UIPasswordInput from '@/components/UI/UIPasswordInput.vue';
    import UIInput from '@/components/UI/UIInput.vue';
    import UISelect from '@/components/UI/UISelect.vue';
    import IconDelete from '@/components/icons/IconDelete.vue';
    import IconSave from '@/components/icons/IconSave.vue';

    import { options } from '@/static/input/list';
    import { useToast } from '@/composables/useToast';
    import { useAccountsStore } from '@/stores/accounts';
    import type { DraftAccount, ValidationErrors, AccountType } from '@/static/mainView/interfaces';

    const props = defineProps<{ draft: DraftAccount; errors: ValidationErrors }>();

    const accountsStore = useAccountsStore();
    const toast = useToast();

    const onBlurValidate = (): void => {
        accountsStore.validateAndSave(props.draft.id);
    };

    const onSelectType = (selectedType: string | null): void => {
        accountsStore.updateDraft(props.draft.id, {
            type: (selectedType as AccountType) || null
        });
        accountsStore.validateAndSave(props.draft.id);
    };

    const onUpdateLabel = (value: string): void => {
        accountsStore.updateDraft(props.draft.id, { labelString: value });
    };

    const onUpdateLogin = (value: string): void => {
        accountsStore.updateDraft(props.draft.id, { login: value });
    };

    const onUpdatePassword = (value: string): void => {
        accountsStore.updateDraft(props.draft.id, { password: value });
    };

    const onRemove = (): void => {
        accountsStore.remove(props.draft.id);
        toast.push({
            type: 'info',
            title: 'Удалено',
            message: 'Запись была удалена',
            timeout: 2500
        });
    };

    const onSave = (): void => {
        const isSaved = accountsStore.validateAndSave(props.draft.id);

        if (isSaved) {
            toast.push({
                type: 'success',
                title: 'Сохранено',
                message: 'Запись успешно сохранена',
                timeout: 2500
            });
            return;
        }

        toast.push({
            type: 'error',
            title: 'Ошибка сохранения',
            message: 'Проверьте логин, тип записи и пароль (для локальной учетной записи).',
            timeout: 4000
        });
    };
</script>

<template>
    <div class="user-field">
        <div class="user-field__actions">
            <icon-delete type="primary" @click="onRemove"></icon-delete>
            <icon-save type="primary" @click="onSave"></icon-save>
        </div>
        <div class="user-field__form">
            <UIInput
                label="Метка"
                placeholder="Метка"
                type="text"
                :model-value="props.draft.labelString"
                @update:modelValue="onUpdateLabel"
                @blur="onBlurValidate"
            />

            <UIInput
                label="Логин"
                placeholder="Логин"
                type="text"
                :model-value="props.draft.login"
                :error="props.errors.login === true"
                @update:modelValue="onUpdateLogin"
                @blur="onBlurValidate"
            />

            <UISelect
                :options="options"
                label="Тип записи"
                placeholder="Выберите"
                :model-value="props.draft.type"
                :error="props.errors.type === true"
                @update:modelValue="onSelectType"
            />

            <UIPasswordInput
                v-if="props.draft.type === 'Локальная'"
                label="Пароль"
                placeholder="Пароль"
                type="password"
                :model-value="props.draft.password"
                :error="props.errors.password === true"
                @update:modelValue="onUpdatePassword"
                @blur="onBlurValidate"
            />
        </div>
    </div>
</template>

<style scoped lang="scss">
    @import '../../../assets/styles/index.scss';

    .user-field {
        display: flex;
        flex-direction: column;
        gap: rem(14px);
        width: 100%;
        border: 1px solid var(--surfaceBorder);
        background-color: var(--surfaceBg);
        box-shadow: var(--shadowSoft);
        padding: rem(18px);
        border-radius: 16px;
        transition:
            transform 0.25s ease,
            box-shadow 0.25s ease,
            border-color 0.25s ease;
        animation: user-field-fade-in 0.35s ease;

        &:hover {
            border-color: var(--surfaceBorderHover);
            transform: translateY(-2px);
            box-shadow: var(--shadowCardHover);
        }

        &__form {
            display: flex;
            justify-content: space-between;
            align-items: end;
            width: 100%;
            gap: rem(16px);

            @include media-xl {
                flex-direction: column;
                align-items: stretch;
            }
        }

        &__actions {
            display: flex;
            justify-content: end;
            gap: rem(8px);
        }
    }

    @keyframes user-field-fade-in {
        from {
            opacity: 0;
            transform: translateY(8px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
</style>
