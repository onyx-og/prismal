import React from 'react';
import catalog from '@site/src/data/components.json';
import styles from './styles.module.css';

type Alias = { name: string; comparable: boolean };
type Entry = { name: string; aliases: Alias[] };

const byName = new Map<string, Entry>(
    (catalog.components as Entry[]).map((c) => [c.name, c])
);

/**
 * The names other design systems use for a component, from its `@aliases`
 * JSDoc tag (see scripts/generate-components-catalog.js). Plain text on the
 * page, so the site search finds the component by any of them.
 */
export default function AlsoKnownAs({ of }: { of: string }): React.ReactElement | null {
    const entry = byName.get(of);
    if (!entry || !entry.aliases.length) return null;
    const equal = entry.aliases.filter((a) => !a.comparable).map((a) => a.name);
    const similar = entry.aliases.filter((a) => a.comparable).map((a) => a.name);
    return (
        <p className={styles.aka}>
            {equal.length > 0 && <span><strong>Also known as:</strong> {equal.join(', ')}</span>}
            {similar.length > 0 && <span><strong>Similar to:</strong> {similar.join(', ')}</span>}
        </p>
    );
}
