import { default as React, ButtonHTMLAttributes } from 'react';
import { ButtonProps as BaseButtonProps } from 'grommet/components/Button';

export interface ButtonProps extends BaseButtonProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'> {
    secondary?: boolean;
    shrinked?: boolean;
    children?: any;
}
export declare function Button(props: ButtonProps): React.JSX.Element;
