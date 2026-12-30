import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { AppTiles } from '@/components/app-tiles';
import { ArchitectureDiagram } from '@/components/architecture';
import { ConformanceHistory, ConformanceSummary, ConformanceTrend } from '@/components/conformance';
import { ConformanceTable } from '@/components/conformance-table';
import { Icon } from '@/components/icons';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    ArchitectureDiagram,
    ConformanceSummary,
    ConformanceHistory,
    ConformanceTable,
    ConformanceTrend,
    AppTiles,
    Icon,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
