/**
 * Builds the component catalog from the components' own JSDoc, so the names
 * other systems use for them are written once, next to the component:
 *
 *     /**
 *      * @component Alert
 *      * @description A component to display alert messages.
 *      * @aliases Toast, Snackbar, Notification, ~Banner
 *      *\/
 *
 * A `~` marks a comparable component rather than an equal one: Prismal's Chip
 * covers a Tag, and only resembles a Badge.
 *
 * Writes:
 * - src/data/components.json      read by <AlsoKnownAs/> on the docs pages
 * - static/components.json        the same catalog, served for agents and tools
 * - static/llms.txt               a plain-text index of it
 * and keeps each component docs page in step: its `keywords` front matter and
 * the <AlsoKnownAs/> line under its title.
 */
const ts = require('typescript');
const fs = require('fs');
const path = require('path');

const reactDir = path.resolve(__dirname, '../../react');
const siteDir = path.resolve(__dirname, '..');
const docsDir = path.join(siteDir, 'docs');
const SITE = 'https://onyx-og.github.io/prismal';

// --- Public names: whatever src/index.ts exports ---------------------------
const indexFile = path.join(reactDir, 'src/index.ts');
const parsed = ts.readConfigFile(path.join(reactDir, 'tsconfig.json'), ts.sys.readFile);
const cmd = ts.parseJsonConfigFileContent(parsed.config, ts.sys, reactDir);
const program = ts.createProgram([indexFile], cmd.options);
const checker = program.getTypeChecker();
const indexSymbol = checker.getSymbolAtLocation(program.getSourceFile(indexFile));
// Name -> the TypeDoc folder its API page lands in, from what kind of thing it is.
const exported = new Map(checker.getExportsOfModule(indexSymbol).map((s) => {
    const target = s.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(s) : s;
    // TypeDoc files an unannotated `const X = (...) => ...` as a function, and
    // one with a declared type (`const X: FC<P> = ...`) as a variable.
    const decl = target.valueDeclaration;
    const arrowConst = decl && ts.isVariableDeclaration(decl) && !decl.type && decl.initializer
        && (ts.isArrowFunction(decl.initializer) || ts.isFunctionExpression(decl.initializer));
    const kind = target.flags & ts.SymbolFlags.Class ? 'classes'
        : target.flags & ts.SymbolFlags.Function || arrowConst ? 'functions'
            : target.flags & ts.SymbolFlags.Variable ? 'variables'
                : undefined;
    return [s.getName(), kind];
}));

// --- JSDoc blocks with @component ------------------------------------------
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return e.name === '__tests__' ? [] : walk(p);
    return /\.tsx?$/.test(e.name) && !/\.(test|stories)\./.test(e.name) ? [p] : [];
});

/** The text of one tag in a JSDoc block, up to the next tag. */
const tagText = (block, tag) => {
    const m = block.match(new RegExp(`@${tag}[ \\t]+([\\s\\S]*?)(?=\\n\\s*\\*\\s*@|$)`));
    if (!m) return undefined;
    return m[1].split('\n').map((l) => l.replace(/^\s*\*\s?/, '').trim()).join(' ').replace(/\s+/g, ' ').trim();
};

/** "Toast, ~Banner" -> [{ name: 'Toast', comparable: false }, { name: 'Banner', comparable: true }] */
const parseAliases = (text) => (text || '').split(',').map((a) => a.trim()).filter(Boolean)
    .map((a) => a.startsWith('~')
        ? { name: a.slice(1).trim(), comparable: true }
        : { name: a, comparable: false });

const components = {};
for (const file of walk(path.join(reactDir, 'src/components'))) {
    const source = fs.readFileSync(file, 'utf8');
    for (const [block] of source.matchAll(/\/\*\*[\s\S]*?\*\//g)) {
        const name = tagText(block.replace(/\*\/$/, ''), 'component');
        if (!name || !exported.has(name) || components[name]) continue;
        const body = block.replace(/\*\/$/, '');
        components[name] = {
            name,
            description: tagText(body, 'description') || '',
            aliases: parseAliases(tagText(body, 'aliases')),
            source: path.relative(path.join(reactDir, '..', '..'), file).split(path.sep).join('/'),
        };
    }
}

// --- Where each one is documented -------------------------------------------
const findDocs = (dir, rel = '') => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    const r = rel ? `${rel}/${e.name}` : e.name;
    if (e.isDirectory()) return findDocs(p, r);
    return /\.mdx?$/.test(e.name) ? [{ file: p, route: r.replace(/\.mdx?$/, '') }] : [];
});
const guidePages = new Map(findDocs(path.join(docsDir, 'components'))
    .map((d) => [path.basename(d.route).toLowerCase(), d]));

for (const c of Object.values(components)) {
    const guide = guidePages.get(c.name.toLowerCase());
    if (guide) {
        c.docs = `/docs/components/${guide.route}`;
        c.guideFile = guide.file;
    }
    // Worked out rather than looked up: TypeDoc writes these pages during the
    // site build, after this script, so a new component has none yet.
    const kind = exported.get(c.name);
    if (kind) c.api = `/docs/react/${kind}/${c.name}`;
}

const sorted = Object.values(components).sort((a, b) => a.name.localeCompare(b.name));
const catalog = {
    package: '@prismal/react',
    description: 'Prismal components with the names other design systems use for them. '
        + 'An alias marked comparable is similar, not equal.',
    components: sorted.map(({ guideFile, ...c }) => ({
        ...c,
        import: `import { ${c.name} } from '@prismal/react';`,
        ...(c.docs ? { docs: SITE + c.docs } : {}),
        ...(c.api ? { api: SITE + c.api } : {}),
    })),
};

const json = JSON.stringify(catalog, null, 2) + '\n';
fs.mkdirSync(path.join(siteDir, 'src/data'), { recursive: true });
fs.writeFileSync(path.join(siteDir, 'src/data/components.json'), json);
fs.writeFileSync(path.join(siteDir, 'static/components.json'), json);

// --- llms.txt ----------------------------------------------------------------
const aliasText = (c) => {
    const equal = c.aliases.filter((a) => !a.comparable).map((a) => a.name);
    const similar = c.aliases.filter((a) => a.comparable).map((a) => a.name);
    return [
        equal.length ? `also known as ${equal.join(', ')}` : '',
        similar.length ? `similar to ${similar.join(', ')}` : '',
    ].filter(Boolean).join('; ');
};
const llms = [
    '# Prismal',
    '',
    '> React design system (`@prismal/react`). Each component below is listed with the names',
    '> other systems use for it, to find the Prismal equivalent of a component you know.',
    '',
    `Machine-readable catalog: ${SITE}/components.json`,
    '',
    '## Components',
    '',
    ...sorted.map((c) => {
        const link = c.docs || c.api;
        const head = link ? `[${c.name}](${SITE}${link})` : c.name;
        const extra = aliasText(c);
        return `- ${head}: ${c.description}${extra ? ` (${extra})` : ''}`;
    }),
    '',
].join('\n');
fs.writeFileSync(path.join(siteDir, 'static/llms.txt'), llms);

// --- Docs pages: keywords front matter and the <AlsoKnownAs/> line --------------
const MARK = '{/* aliases: generated from @aliases, see scripts/generate-components-catalog.js */}';
let touched = 0;
for (const c of sorted) {
    if (!c.guideFile) continue;
    const original = fs.readFileSync(c.guideFile, 'utf8');
    let text = original.replace(/\r\n/g, '\n');

    // Front matter: keep any other keys, replace `keywords`.
    const keywords = [c.name, ...c.aliases.map((a) => a.name)];
    const kwLine = `keywords: [${keywords.map((k) => JSON.stringify(k)).join(', ')}]`;
    const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
    if (fm) {
        const lines = fm[1].split('\n').filter((l) => !/^keywords:/.test(l));
        text = `---\n${[...lines, kwLine].join('\n')}\n---\n` + text.slice(fm[0].length);
    } else if (c.aliases.length) {
        text = `---\n${kwLine}\n---\n\n` + text;
    }

    // The line under the title.
    text = text.replace(new RegExp(`\\n${MARK.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}\\n<AlsoKnownAs[^\\n]*\\n`), '\n');
    if (c.aliases.length) {
        text = text.replace(/^(# .*\n)/m, `$1\n${MARK}\n<AlsoKnownAs of="${c.name}" />\n`);
    }
    text = text.replace(/\n{3,}/g, '\n\n');

    if (text !== original.replace(/\r\n/g, '\n')) {
        fs.writeFileSync(c.guideFile, text);
        touched++;
    }
}

const withAliases = sorted.filter((c) => c.aliases.length).length;
console.log(`Component catalog: ${sorted.length} components, ${withAliases} with aliases; ${touched} docs page(s) updated.`);
const missing = sorted.filter((c) => !c.aliases.length).map((c) => c.name);
if (missing.length) console.log(`  No @aliases yet: ${missing.join(', ')}`);
