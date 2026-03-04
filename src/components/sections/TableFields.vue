<script setup lang="ts">
    import UserField from '../blocks/tableFields/UserField.vue';
    import { useAccountsStore } from '@/stores/accounts';
    import { onMounted } from 'vue';

    const accountsStore = useAccountsStore();

    onMounted(() => {
        accountsStore.loadFromStorage();
    });
</script>

<template>
    <div class="table-fields">
        <user-field
            v-for="item in accountsStore.allDrafts"
            :key="item.id"
            :draft="item"
            :errors="accountsStore.getErrors(item.id)"
        />
    </div>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .table-fields {
        display: flex;
        flex-direction: column;
        gap: rem(14px);
        width: 100%;
        animation: table-fields-fade-in 0.5s ease;
    }

    @keyframes table-fields-fade-in {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
</style>
