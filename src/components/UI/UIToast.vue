<script setup lang="ts">
    import { computed } from 'vue';
    import { useToast } from '@/composables/useToast';
    import type { ToastItem } from '@/composables/useToast';

    type ToastPosition =
        | 'top-right'
        | 'top-left'
        | 'top-center'
        | 'bottom-right'
        | 'bottom-left'
        | 'bottom-center';

    interface ToastProps {
        position?: ToastPosition;
    }

    const props = withDefaults(defineProps<ToastProps>(), {
        position: 'bottom-right'
    });

    const toast = useToast();
    const toastItems = computed<ToastItem[]>(() => toast.toasts.value);

    const containerPositionClass = computed(() => `ui-toast--position-${props.position}`);

    const onClose = (toastId: string): void => {
        toast.dismiss(toastId);
    };
</script>

<template>
    <div class="ui-toast" :class="containerPositionClass" aria-live="polite" aria-atomic="true">
        <TransitionGroup name="ui-toast-list" tag="div" class="ui-toast__list">
            <div
                v-for="toastItem in toastItems"
                :key="toastItem.id"
                class="ui-toast__item"
                :class="`ui-toast__item--${toastItem.type}`"
            >
                <div class="ui-toast__content">
                    <p v-if="toastItem.title" class="ui-toast__title">{{ toastItem.title }}</p>
                    <p class="ui-toast__message">{{ toastItem.message }}</p>
                </div>

                <button
                    class="ui-toast__close"
                    type="button"
                    aria-label="Закрыть"
                    @click="onClose(toastItem.id)"
                >
                    ×
                </button>
            </div>
        </TransitionGroup>
    </div>
</template>

<style scoped lang="scss">
    .ui-toast {
        position: fixed;
        z-index: 1200;
        pointer-events: none;
        max-width: min(92vw, 420px);

        &--position-top-right {
            top: 20px;
            right: 20px;
        }

        &--position-top-left {
            top: 20px;
            left: 20px;
        }

        &--position-top-center {
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
        }

        &--position-bottom-right {
            right: 20px;
            bottom: 20px;
        }

        &--position-bottom-left {
            bottom: 20px;
            left: 20px;
        }

        &--position-bottom-center {
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
        }

        &__list {
            display: flex;
            flex-direction: column;
            gap: 12px;
        }

        &__item {
            pointer-events: auto;
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 12px;
            padding: 12px 14px;
            border-radius: 14px;
            color: var(--toastTextColor);
            box-shadow: var(--toastShadow);
            border: 1px solid var(--toastBorder);
            background-color: var(--toastBg);
            backdrop-filter: blur(6px);

            &--success {
                background-color: var(--toastSuccessBg);
            }

            &--error {
                background-color: var(--toastErrorBg);
            }

            &--warning {
                background-color: var(--toastWarningBg);
            }

            &--info {
                background-color: var(--toastInfoBg);
            }
        }

        &__content {
            display: flex;
            flex-direction: column;
            gap: 4px;
        }

        &__title {
            font-size: 15px;
            font-weight: 700;
            line-height: 1.2;
        }

        &__message {
            font-size: 14px;
            line-height: 1.3;
        }

        &__close {
            border: none;
            background: var(--toastCloseBg);
            color: var(--toastTextColor);
            cursor: pointer;
            font-size: 18px;
            line-height: 1;
            width: 24px;
            height: 24px;
            border-radius: 20px;
            margin-top: -2px;
            transition:
                background-color 0.2s ease,
                transform 0.2s ease;

            &:hover {
                background: var(--toastCloseBgHover);
                transform: scale(1.06);
            }
        }
    }

    .ui-toast-list-enter-active,
    .ui-toast-list-leave-active {
        transition: all 0.25s ease;
    }

    .ui-toast-list-enter-from,
    .ui-toast-list-leave-to {
        opacity: 0;
        transform: translateY(-8px) scale(0.9);
    }
</style>
