import { ref } from 'vue';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export type ToastPosition =
    | 'top-right'
    | 'top-left'
    | 'top-center'
    | 'bottom-right'
    | 'bottom-left'
    | 'bottom-center';

export interface ToastItem {
    id: string;
    type: ToastType;
    title?: string;
    message: string;
    timeout: number;
    createdAt: number;
}

export interface CreateToastPayload {
    type?: ToastType;
    title?: string;
    message: string;
    timeout?: number;
}

const DEFAULT_TIMEOUT = 3000;

const toastItems = ref<ToastItem[]>([]);
const activeToastTimers = new Map<string, ReturnType<typeof setTimeout>>();

let fallbackToastIdCounter = 0;

function generateToastId(): string {
    const randomUUID = globalThis.crypto?.randomUUID;
    if (typeof randomUUID === 'function') {
        return randomUUID.call(globalThis.crypto);
    }

    fallbackToastIdCounter += 1;
    return `toast-${fallbackToastIdCounter}`;
}

const dismiss = (toastId: string): void => {
    const activeTimer = activeToastTimers.get(toastId);
    if (activeTimer) {
        clearTimeout(activeTimer);
        activeToastTimers.delete(toastId);
    }

    toastItems.value = toastItems.value.filter((toast) => toast.id !== toastId);
};

const push = (payload: CreateToastPayload): string => {
    const toastId = generateToastId();
    const timeout = payload.timeout ?? DEFAULT_TIMEOUT;

    const nextToast: ToastItem = {
        id: toastId,
        type: payload.type ?? 'info',
        title: payload.title,
        message: payload.message,
        timeout,
        createdAt: Date.now()
    };

    toastItems.value = [...toastItems.value, nextToast];

    if (timeout > 0) {
        const dismissTimer = setTimeout(() => {
            dismiss(toastId);
        }, timeout);

        activeToastTimers.set(toastId, dismissTimer);
    }

    return toastId;
};

const clearAll = (): void => {
    for (const timer of activeToastTimers.values()) {
        clearTimeout(timer);
    }

    activeToastTimers.clear();
    toastItems.value = [];
};

export function useToast() {
    return {
        toasts: toastItems,
        push,
        dismiss,
        clearAll
    };
}
