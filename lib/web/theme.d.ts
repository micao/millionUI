import { ButtonProps } from './components/Button';

type BaseTheme = {
    global: {
        colors: {
            background: string;
            [x: string]: any;
        };
        font: {
            family: string;
            [x: string]: any;
        };
        [x: string]: any;
    };
    button: {
        extend?: ({ theme: { global }, primary, secondary, disabled }: ButtonProps & {
            theme: Theme;
            primary?: boolean;
            secondary?: boolean;
            disabled?: boolean;
        }) => string;
        [x: string]: any;
    };
    [x: string]: any;
};
export type ThemeExtension = {
    global: {
        colors: {
            background: string;
            error: string;
            success: string;
            [x: string]: any;
        };
        shadows: {
            buttons: string;
        };
        [x: string]: any;
    };
    formField: {
        error: {
            margin: {
                vertical: string;
                horizontal: string;
            };
        };
        label: {
            margin: {
                horizontal: string;
                vertical: string;
            };
        };
        margin: {
            bottom: string;
        };
        [x: string]: any;
    };
    select: {
        icons: {
            margin: string;
            color: string;
        };
        [x: string]: any;
    };
    keypad: {
        background: string;
        keys: {
            del: {
                icon: {
                    color: string;
                };
            };
        };
    };
    radioButton: {
        color: {
            dark: string;
            light: string;
        };
        check: {
            color: {
                dark: string;
                light: string;
            };
        };
        [x: string]: any;
    };
    [x: string]: any;
};
export type Theme = BaseTheme & ThemeExtension;
export {};
