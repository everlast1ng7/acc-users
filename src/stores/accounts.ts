import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type {
    Account,
    AccountType,
    DraftAccount,
    LabelItem,
    ValidationErrors
} from '@/static/mainView/interfaces';

import {
    STORAGE_KEY,
    LOGIN_MAX_LENGTH,
    PASSWORD_MAX_LENGTH,
    LABELS_MAX_LENGTH
} from '@/static/stateAccounts/consts';

function generateUniqueId(): string {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function convertLabelStringToArray(labelString: string): LabelItem[] {
    if (!labelString) return [];
    return labelString
        .split(';')
        .map((raw) => raw.trim())
        .filter((text) => text.length > 0)
        .map((text) => ({ text }));
}

function convertLabelsToString(labels: LabelItem[]): string {
    return labels.map((label) => label.text).join(';');
}

function validateDraftAccount(draft: DraftAccount): ValidationErrors {
    const errors: ValidationErrors = {};

    if (draft.type !== 'LDAP' && draft.type !== 'Локальная') {
        errors.type = true;
    }

    const normalizedLogin = draft.login?.trim() ?? '';
    if (normalizedLogin.length === 0 || normalizedLogin.length > LOGIN_MAX_LENGTH) {
        errors.login = true;
    }

    const rawPassword = draft.password ?? '';
    const isLocalAccount = draft.type === 'Локальная';
    if (isLocalAccount) {
        if (
            !rawPassword ||
            rawPassword.trim().length === 0 ||
            rawPassword.length > PASSWORD_MAX_LENGTH
        ) {
            errors.password = true;
        }
    }

    return errors;
}

export const useAccountsStore = defineStore('accounts', () => {
    const accountDrafts = ref<DraftAccount[]>([]);
    const validationErrorsById = ref<Record<string, ValidationErrors>>({});
    const persistedAccounts = ref<Account[]>([]);

    function loadFromStorage(): void {
        try {
            const rawAccountsJson = localStorage.getItem(STORAGE_KEY);
            const storedAccounts: Account[] = rawAccountsJson ? JSON.parse(rawAccountsJson) : [];
            persistedAccounts.value = Array.isArray(storedAccounts) ? storedAccounts : [];

            accountDrafts.value = persistedAccounts.value.map((account) => ({
                id: account.id || generateUniqueId(),
                labelString: convertLabelsToString(account.labels || []),
                type: account.type ?? null,
                login: account.login ?? '',
                password: account.password ?? ''
            }));

            validationErrorsById.value = {};
        } catch {
            persistedAccounts.value = [];
            accountDrafts.value = [];
            validationErrorsById.value = {};
        }
    }

    function saveToLocalStorage(): void {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(persistedAccounts.value));
    }

    function addEmpty(): void {
        const newId = generateUniqueId();
        accountDrafts.value.push({
            id: newId,
            labelString: '',
            type: null,
            login: '',
            password: ''
        });
        validationErrorsById.value[newId] = {};
    }

    function remove(id: string): void {
        accountDrafts.value = accountDrafts.value.filter((draft) => draft.id !== id);
        persistedAccounts.value = persistedAccounts.value.filter((account) => account.id !== id);
        delete validationErrorsById.value[id];
        saveToLocalStorage();
    }

    function updateDraft(id: string, patch: Partial<DraftAccount>): void {
        const draftIndex = accountDrafts.value.findIndex((draft) => draft.id === id);
        if (draftIndex === -1) return;

        const updatedDraft = {
            ...accountDrafts.value[draftIndex],
            ...patch
        };

        if (patch.type === 'LDAP') {
            updatedDraft.password = '';
        }

        accountDrafts.value[draftIndex] = updatedDraft;
    }

    function validateAndSave(id: string): boolean {
        const currentDraft = accountDrafts.value.find((draft) => draft.id === id);
        if (!currentDraft) return false;

        const trimmedLogin = (currentDraft.login ?? '').trim().slice(0, LOGIN_MAX_LENGTH);
        const trimmedPassword = (currentDraft.password ?? '').slice(0, PASSWORD_MAX_LENGTH);
        const trimmedLabelString = (currentDraft.labelString ?? '').slice(0, LABELS_MAX_LENGTH);

        currentDraft.login = trimmedLogin;
        currentDraft.password = trimmedPassword;
        currentDraft.labelString = trimmedLabelString;

        const validation = validateDraftAccount(currentDraft);
        validationErrorsById.value[id] = validation;
        const hasAnyError = Object.keys(validation).length > 0;
        if (hasAnyError) return false;

        const accountToSave: Account = {
            id: currentDraft.id,
            labels: convertLabelStringToArray(currentDraft.labelString),
            type: currentDraft.type as AccountType,
            login: currentDraft.login,
            password: currentDraft.type === 'LDAP' ? null : currentDraft.password
        };

        const existingIndex = persistedAccounts.value.findIndex((acc) => acc.id === id);
        if (existingIndex === -1) persistedAccounts.value.push(accountToSave);
        else persistedAccounts.value[existingIndex] = accountToSave;

        saveToLocalStorage();
        return true;
    }

    const allDrafts = computed(() => accountDrafts.value);
    const getErrors = (id: string): ValidationErrors => validationErrorsById.value[id] || {};

    return {
        drafts: accountDrafts,
        savedAccounts: persistedAccounts,
        allDrafts,
        loadFromStorage,
        addEmpty,
        remove,
        updateDraft,
        validateAndSave,
        getErrors
    };
});
