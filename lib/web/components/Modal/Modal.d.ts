import { default as React } from 'react';
import { Theme } from '../../theme';
import { LayerProps } from '../Layer';

interface ModalProps extends LayerProps {
    color: string;
    closeHandler: () => void;
    header: () => any;
    body: () => any;
    size?: string;
    background?: string;
    closeIconColor?: string;
    closeIconHoverColor?: string;
    fill?: boolean | "vertical" | "horizontal";
    theme: Theme;
}
declare const _default: React.ForwardRefExoticComponent<Omit<ModalProps, keyof import('styled-components').ExecutionProps> & import('styled-components').ExecutionProps & React.RefAttributes<any>> & import('styled-components/dist/utils/hoist').NonReactStatics<({ color, closeHandler, header, body, size, background, closeIconColor, closeIconHoverColor, fill, ...props }: ModalProps) => React.JSX.Element>;
export default _default;
