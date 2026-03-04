<script setup lang="ts">
    import UIButton from '@/components/UI/UIButton.vue';
    import UITitle from '@/components/UI/UITitle.vue';

    interface WrapperTitleRecordsProps {
        title: string;
    }

    const componentProps = withDefaults(defineProps<WrapperTitleRecordsProps>(), {
        title: ''
    });

    const emit = defineEmits<{
        (e: 'add'): void;
    }>();

    const onAddClick = (): void => {
        emit('add');
    };
</script>

<template>
    <div class="title-records">
        <UITitle :text="componentProps.title" tag="h1" size="large" />
        <UIButton
            class="title-records__add-button"
            label="+"
            aria-label="Добавить запись"
            @click="onAddClick"
        />
    </div>
</template>

<style scoped lang="scss">
    @import '../../../assets/styles/index.scss';

    .title-records {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: rem(16px);
        width: 100%;

        &__add-button {
            width: 44px;
            height: 44px;
            padding: 0;
            border-radius: 12px;
            box-shadow: var(--shadowButtonHover);
            transition:
                transform 0.2s ease,
                box-shadow 0.2s ease;

            &:hover {
                transform: translateY(-1px);
                box-shadow: var(--shadowButtonHover);
            }
        }
    }
</style>
