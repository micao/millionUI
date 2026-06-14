import { default as React } from 'react';
import { Theme } from '../../theme';

interface MessageBubbleProps {
    right?: boolean;
    color: string;
    theme: Theme;
    children?: any;
}
declare const _default: React.ForwardRefExoticComponent<Omit<MessageBubbleProps, keyof import('styled-components').ExecutionProps> & import('styled-components').ExecutionProps & React.RefAttributes<any>> & import('styled-components/dist/utils/hoist').NonReactStatics<({ right, children, ...props }: MessageBubbleProps) => React.JSX.Element>;
export default _default;
