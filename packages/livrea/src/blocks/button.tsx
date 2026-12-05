/** @jsxImportSource livrea */
import { defineBlock, field, hostComponent } from 'livrea';
import { HOST, type ButtonSize, type ButtonType } from '../shared.js';

export const PrismalButtonHost = hostComponent<{
    label: string;
    type: ButtonType;
    size: ButtonSize;
    iconName?: string;
    onPress?: () => void;
}>(HOST.button);

/** The current language's text, falling back to English, then to any. */
const localized = (text: Readonly<Record<string, string>>, lang: string): string =>
    text[lang] || text.en || Object.values(text).find(Boolean) || '';

/**
 * Prismal's Button. Pressing it asks the app for the action named in `action`
 * (one of the actions the app declares, e.g. `navigate`), with `value` as its
 * argument; with no action, it does nothing.
 */
export const PrismalButton = defineBlock({
    id: 'prismal-button',
    label: { en: 'Button (Prismal)', it: 'Pulsante (Prismal)' },
    fields: {
        label: field.localizedText({
            label: { en: 'Label', it: 'Etichetta' },
            default: { en: 'Continue', it: 'Continua' }
        }),
        type: field.select({
            label: { en: 'Style', it: 'Stile' },
            options: [
                { value: 'primary', label: { en: 'Primary', it: 'Primario' } },
                { value: 'default', label: { en: 'Default', it: 'Predefinito' } },
                { value: 'text', label: { en: 'Text', it: 'Testo' } }
            ],
            default: 'primary'
        }),
        size: field.select({
            label: { en: 'Size', it: 'Dimensione' },
            options: [
                { value: 'xs', label: { en: 'Extra small', it: 'Molto piccolo' } },
                { value: 'sm', label: { en: 'Small', it: 'Piccolo' } },
                { value: 'md', label: { en: 'Medium', it: 'Medio' } },
                { value: 'lg', label: { en: 'Large', it: 'Grande' } }
            ],
            default: 'md'
        }),
        iconName: field.text({ label: { en: 'Icon', it: 'Icona' }, default: '' }),
        action: field.text({ label: { en: 'Action', it: 'Azione' }, default: '' }),
        value: field.text({ label: { en: 'Action value', it: 'Valore azione' }, default: '' })
    },
    render({ label, type, size, iconName, action, value }) {
        const lang = String((this.store as { language?: unknown }).language ?? 'en');
        return (
            <PrismalButtonHost
                label={localized(label, lang)}
                type={type}
                size={size}
                iconName={iconName || undefined}
                onPress={() => {
                    if (action) this.action(action, value);
                }}
            />
        );
    }
});
