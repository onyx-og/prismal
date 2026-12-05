/** @jsxImportSource livrea */
import { defineBlock, field, hostComponent } from 'livrea';
import { ELEVATION_MAX, HOST, type Orientation, type Padding, type Radius } from '../shared.js';
import { PADDING_OPTIONS, RADIUS_OPTIONS } from './options.js';

export const PrismalCardHost = hostComponent<{
    padding: Padding;
    borderRadius: Radius;
    orientation: Orientation;
    elevation: number;
    accent?: string;
    children?: unknown;
}>(HOST.card);

/**
 * Region markers: what goes in Card's `header` and `footer` props. Only plain
 * data crosses into the app, so a ReactNode prop can't; its content travels as
 * children inside a marker instead, and the app-side Card lifts it back out.
 */
export const PrismalCardHeader = hostComponent<{ children?: unknown }>(HOST.cardHeader);
export const PrismalCardFooter = hostComponent<{ children?: unknown }>(HOST.cardFooter);

/** Prismal's Card, with its header, body and footer as slots. */
export const PrismalCard = defineBlock({
    id: 'prismal-card',
    label: { en: 'Card (Prismal)', it: 'Scheda (Prismal)' },
    fields: {
        padding: field.select({ label: { en: 'Padding', it: 'Spaziatura' }, options: PADDING_OPTIONS, default: 's' }),
        borderRadius: field.select({ label: { en: 'Corners', it: 'Angoli' }, options: RADIUS_OPTIONS, default: 'xs' }),
        orientation: field.select({
            label: { en: 'Layout', it: 'Disposizione' },
            options: [
                { value: 'vertical', label: { en: 'Vertical', it: 'Verticale' } },
                { value: 'horizontal', label: { en: 'Horizontal', it: 'Orizzontale' } }
            ],
            default: 'vertical'
        }),
        elevation: field.range({ label: { en: 'Elevation', it: 'Elevazione' }, min: 0, max: ELEVATION_MAX, step: 1, default: 0 }),
        useAccent: field.toggle({ label: { en: 'Accent colour', it: 'Colore di accento' }, default: false }),
        accent: field.color({ label: { en: 'Accent', it: 'Accento' }, default: '#38bdf8' }),
        // A slot can't tell whether it's empty, so the header and footer are opt-in:
        // otherwise Prismal draws their (empty) sections anyway.
        showHeader: field.toggle({ label: { en: 'Header', it: 'Intestazione' }, default: true }),
        showFooter: field.toggle({ label: { en: 'Footer', it: 'Piè di pagina' }, default: false })
    },
    slots: ['Header', 'Body', 'Footer'],
    render({ padding, borderRadius, orientation, elevation, useAccent, accent, showHeader, showFooter }, slots) {
        return (
            <PrismalCardHost
                padding={padding}
                borderRadius={borderRadius}
                orientation={orientation}
                elevation={elevation}
                accent={useAccent ? accent : undefined}
            >
                {showHeader ? (
                    <PrismalCardHeader>
                        <slots.Header />
                    </PrismalCardHeader>
                ) : null}
                <slots.Body />
                {showFooter ? (
                    <PrismalCardFooter>
                        <slots.Footer />
                    </PrismalCardFooter>
                ) : null}
            </PrismalCardHost>
        );
    }
});
