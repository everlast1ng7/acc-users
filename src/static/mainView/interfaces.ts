export type AccountType = 'LDAP' | 'Локальная';

export interface LabelItem {
    text: string;
}

export interface Account {
    id: string;
    labels: LabelItem[];
    type: AccountType | null;
    login: string;
    password: string | null;
}

export interface DraftAccount {
    id: string;
    labelString: string;
    type: AccountType | null;
    login: string;
    password: string;
}

export interface ValidationErrors {
    login?: boolean;
    password?: boolean;
    type?: boolean;
}
