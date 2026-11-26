import type { MDXComponents } from 'mdx/types'
import { slugify } from '@/lib/slug'

export const useMDXComponents = (components: MDXComponents): MDXComponents => ({
  h2: ({ children }) => (
    <h2 id={slugify(children)} data-rail-mark data-label={String(children)}>
      {children}
    </h2>
  ),
  ...components,
})
