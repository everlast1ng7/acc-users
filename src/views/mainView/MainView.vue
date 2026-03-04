<script setup lang="ts">
    import WrapperTitleRecords from '@/components/blocks/title/WrapperTitleRecords.vue';
    import WarningMessage from '@/components/blocks/warningMessage/WarningMessage.vue';
    import IconQuestion from '@/components/icons/IconQuestion.vue';
    import TableFields from '@/components/sections/TableFields.vue';
    import { useToast } from '@/composables/useToast';
    import { useAccountsStore } from '@/stores/accounts';

    const accountsStore = useAccountsStore();
    const toast = useToast();

    const onAdd = (): void => {
        accountsStore.addEmpty();
        toast.push({
            type: 'info',
            title: 'Новая запись',
            message: 'Добавлена пустая учетная запись',
            timeout: 2200,
        });
    };
</script>

<template>
    <div class="main-page">
        <wrapper-title-records title="Учетные записи (by Андрюх Арсений)" @add="onAdd"></wrapper-title-records>
        <warning-message
            text="Для указания нескольких меток для одной пары логин/пароль используйте разделитель ;"
            ><icon-question type="primary"></icon-question
        ></warning-message>
        <table-fields></table-fields>
    </div>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .main-page {
        display: flex;
        flex-direction: column;
        gap: rem(28px);
        padding: rem(48px) rem(16px) rem(56px);
        width: 100%;
        max-width: 1120px;
        margin: 0 auto;
        animation: main-page-fade-in 0.45s ease;
    }

    @keyframes main-page-fade-in {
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
