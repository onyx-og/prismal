import { Children, isValidElement, type ReactNode } from 'react';
import { Card } from '@prismal/react';
import { read, type HostComponentProps } from 'livrea/react';
import { ELEVATION_MAX, ORIENTATIONS, PADDINGS, RADII } from '../shared.js';

const HEX = /^#[0-9a-fA-F]{3,8}$/;

/** A region marker renders its content where it stands; Card lifts it into a prop instead. */
export function CardHeaderRegion({ children }: HostComponentProps) {
    return <>{children}</>;
}
export function CardFooterRegion({ children }: HostComponentProps) {
    return <>{children}</>;
}

/** Splits the card's children into Prismal's `header`, `footer` and body. */
function splitRegions(children: ReactNode) {
    let header: ReactNode;
    let footer: ReactNode;
    const body: ReactNode[] = [];
    Children.forEach(children, (child) => {
        if (isValidElement<{ children?: ReactNode }>(child) && child.type === CardHeaderRegion) header = child.props.children;
        else if (isValidElement<{ children?: ReactNode }>(child) && child.type === CardFooterRegion) footer = child.props.children;
        else body.push(child);
    });
    return { header, footer, body };
}

export function CardAdapter(props: HostComponentProps) {
    const { header, footer, body } = splitRegions(props.children);
    const accent = read.optionalText(props.accent);
    const elevation = Math.min(ELEVATION_MAX, Math.max(0, Math.round(read.number(props.elevation, 0))));
    return (
        <Card
            padding={read.oneOf(props.padding, PADDINGS, 's')}
            borderRadius={read.oneOf(props.borderRadius, RADII, 'xs')}
            orientation={read.oneOf(props.orientation, ORIENTATIONS, 'vertical')}
            elevation={elevation as 0 | 1 | 2 | 3 | 4}
            accent={accent && HEX.test(accent) ? accent : undefined}
            header={header}
            footer={footer}
        >
            {body}
        </Card>
    );
}
