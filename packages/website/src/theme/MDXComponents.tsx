// Adds site components to every MDX page without an import.
import MDXComponents from '@theme-original/MDXComponents';
import AlsoKnownAs from '@site/src/components/AlsoKnownAs';

export default {
    ...MDXComponents,
    AlsoKnownAs,
};
