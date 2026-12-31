import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { AgentFlow } from '@/components/agent-flow';
import { AppIconGrid } from '@/components/app-icons';
import { AppsTable } from '@/components/apps-table';
import { ArchitectureDiagram } from '@/components/architecture';
import { ConformanceHistory, ConformanceSummary, ConformanceTrend } from '@/components/conformance';
import { ConformanceTable } from '@/components/conformance-table';
import { Icon } from '@/components/icons';

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    AgentFlow,
    ArchitectureDiagram,
    ConformanceSummary,
    ConformanceHistory,
    ConformanceTable,
    ConformanceTrend,
    AppIconGrid,
    AppsTable,
    Icon,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
