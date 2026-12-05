import { Button } from '@prismal/react';
import { read, type HostComponentProps } from 'livrea/react';
import { BUTTON_SIZES, BUTTON_TYPES } from '../shared.js';

export function ButtonAdapter(props: HostComponentProps) {
    const onPress = read.callback(props.onPress);
    return (
        <Button
            type={read.oneOf(props.type, BUTTON_TYPES, 'default')}
            size={read.oneOf(props.size, BUTTON_SIZES, 'md')}
            iconName={read.optionalText(props.iconName)}
            onClick={() => onPress()}
        >
            {read.text(props.label, 'Continue')}
        </Button>
    );
}
