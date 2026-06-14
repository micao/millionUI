import { default as React } from 'react';
import { Theme } from '../../theme';

export declare const DEL_KEY: {
    label: (theme: Theme) => React.JSX.Element;
    transform: (value: string) => string;
    color: string;
};
export declare const DOT_KEY: {
    label: string;
    value: string;
    disabled: (value: string) => boolean;
};
export declare const INT_KEYPAD: ({
    label: string;
    value: string;
} | {
    label: (theme: Theme) => React.JSX.Element;
    transform: (value: string) => string;
    color: string;
})[];
export declare const FLOAT_KEYPAD: ({
    label: string;
    value: string;
} | {
    label: (theme: Theme) => React.JSX.Element;
    transform: (value: string) => string;
    color: string;
})[];
interface Key {
    label: ((theme: Theme) => any) | string;
    background?: (theme: Theme) => string;
    transform?: (value: string) => string;
    disabled?: (value: string) => boolean;
    value?: string;
}
export interface KeypadProps {
    onChange: (value: string) => void;
    keys?: Key[];
    disabled?: boolean;
    size?: string;
    theme: Theme;
}
declare const _default: React.ForwardRefExoticComponent<Omit<KeypadProps, keyof import('styled-components').ExecutionProps> & import('styled-components').ExecutionProps & React.RefAttributes<any>> & import('styled-components/dist/utils/hoist').NonReactStatics<({ keys, onChange, disabled, size, theme }: KeypadProps) => React.JSX.Element>;
export default _default;
