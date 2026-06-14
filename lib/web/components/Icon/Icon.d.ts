import { default as React } from 'react';
import { Theme } from '../../theme';

interface IconProps {
    icon: string;
    size?: string;
    color?: string;
    a11yTitle: string;
    light?: boolean;
    theme: Theme;
}
declare const _default: React.ForwardRefExoticComponent<Omit<IconProps, keyof import('styled-components').ExecutionProps> & import('styled-components').ExecutionProps & React.RefAttributes<any>> & import('styled-components/dist/utils/hoist').NonReactStatics<({ icon, size, a11yTitle, light, color }: IconProps) => React.JSX.Element>;
export default _default;
