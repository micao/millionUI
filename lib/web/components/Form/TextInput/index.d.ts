import { default as React } from 'react';

export interface TextInputProps {
    id?: string;
    value?: string | number;
    secondary?: boolean;
    focus?: boolean;
    placeholder: any;
    onChange?: (event: React.FormEvent<HTMLInputElement>) => void;
}
export declare function TextInput(props: TextInputProps): React.JSX.Element;
