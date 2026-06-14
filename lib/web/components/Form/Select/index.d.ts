import { default as React } from 'react';
import { SelectProps as BaseSelectProps } from 'grommet/components/Select';
import { Theme } from '../../../theme';

interface SelectProps extends BaseSelectProps {
    theme: Theme;
}
declare const ThemedSelect: React.ForwardRefExoticComponent<Omit<SelectProps, keyof import('styled-components').ExecutionProps> & import('styled-components').ExecutionProps & React.RefAttributes<any>> & import('styled-components/dist/utils/hoist').NonReactStatics<({ value, placeholder, theme, ...props }: SelectProps) => React.JSX.Element>;
export { ThemedSelect as Select };
