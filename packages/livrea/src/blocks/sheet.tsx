/** @jsxImportSource livrea */
import { defineBlock, field, hostComponent } from 'livrea';
import { HOST, type SheetSide } from '../shared.js';

export const PrismalSheetHost = hostComponent<{
    label: string;
    title: string;
    side: SheetSide;
    children?: unknown;
}>(HOST.sheet);

const localized = (text: Readonly<Record<string, string>>, lang: string): string =>
    text[lang] || text.en || Object.values(text).find(Boolean) || '';

/**
 * A button that opens a Prismal Sheet holding the `Body` slot. Whether it's
 * open is the app's state: opening and closing never round-trip through the
 * theme.
 */
export const PrismalSheet = defineBlock({
    id: 'prismal-sheet',
    label: { en: 'Sheet (Prismal)', it: 'Pannello (Prismal)' },
    fields: {
        label: field.localizedText({
            label: { en: 'Button label', it: 'Etichetta pulsante' },
            default: { en: 'Open details', it: 'Apri dettagli' }
        }),
        title: field.localizedText({
            label: { en: 'Sheet title', it: 'Titolo pannello' },
            default: { en: 'Details', it: 'Dettagli' }
        }),
        side: field.select({
            label: { en: 'Side', it: 'Lato' },
            options: [
                { value: 'right', label: { en: 'Right', it: 'Destra' } },
                { value: 'left', label: { en: 'Left', it: 'Sinistra' } },
                { value: 'bottom', label: { en: 'Bottom', it: 'Basso' } },
                { value: 'top', label: { en: 'Top', it: 'Alto' } },
                { value: 'center', label: { en: 'Dialog', it: 'Finestra' } }
            ],
            default: 'right'
        })
    },
    slots: ['Body'],
    render({ label, title, side }, slots) {
        const lang = String((this.store as { language?: unknown }).language ?? 'en');
        return (
            <PrismalSheetHost label={localized(label, lang) || 'Open'} title={localized(title, lang)} side={side}>
                <slots.Body />
            </PrismalSheetHost>
        );
    }
});
