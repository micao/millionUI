import { default as React } from 'react';
import { TextAreaProps as BaseTextAreaProps } from 'grommet/components/TextArea';

export interface TextAreaProps extends BaseTextAreaProps {
    secondary?: boolean;
    focus?: boolean;
    rows?: number;
}
export declare function TextArea(props: TextAreaProps): React.JSX.Element;
