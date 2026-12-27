import { Component } from '@angular/core';

type RoadmapStatus = 'completed' | 'in-progress' | 'planned';

interface RoadmapItem {
  title: string;
  description: string;
}

interface RoadmapGroup {
  title: string;
  status: RoadmapStatus;
  items: RoadmapItem[];
}

@Component({
  selector: 'app-roadmap',
  imports: [],
  templateUrl: './roadmap.html',
  styleUrl: './roadmap.scss',
})
export class Roadmap {
  readonly roadmap: RoadmapGroup[] = [
    {
      title: 'Completed',
      status: 'completed',
      items: [
        {
          title: 'Markdown Scenario Parser',
          description:
            'Parse human-readable Markdown scenarios into executable test instructions.',
        },
        {
          title: 'Step Registry',
          description:
            'Register and resolve step definitions with typed parameters and data tables.',
        },
        {
          title: 'Playwright Integration',
          description:
            'Execute automated browser tests using Playwright and TypeScript.',
        },
        {
          title: 'Custom World',
          description:
            'Provide an execution context and lifecycle hooks for individual test scenarios.',
        },
        {
          title: 'Step Definition Generator',
          description:
            'Generate missing step definitions while preserving existing implementations.',
        },
        {
          title: 'Command Line Interface',
          description:
            'Execute scenarios and filter test runs using command-line arguments.',
        },
        {
          title: 'Reporting Exporters',
          description:
            'Export execution results to JSON, JUnit XML and Robot Framework XML.',
        },
        {
          title: 'Xray Cloud Integration',
          description:
            'Publish automated test results to Xray Cloud.',
        },
        {
          title: 'Confluence Synchronization',
          description:
            'Synchronize Markdown test scenarios with Confluence.',
        },
        {
          title: 'GitHub Actions',
          description:
            'Support automated CI/CD pipelines and scheduled nightly test runs.',
        },
        {
          title: 'PostgreSQL Integration',
          description:
            'Store test execution results in a PostgreSQL database.',
        },
        {
          title: 'Monorepo Architecture',
          description:
            'Organize applications and shared packages using npm workspaces.',
        },
      ],
    },
    {
      title: 'In Progress',
      status: 'in-progress',
      items: [
        {
          title: 'Test Execution Management',
          description:
            'Group individual scenario runs into shared test executions using GitHub Actions run IDs.',
        },
        {
          title: 'Test Management Dashboard',
          description:
            'Provide a web interface for exploring test executions, scenarios and individual steps.',
        },
        {
          title: 'Execution Worker',
          description:
            'Process automated test execution jobs independently from the dashboard.',
        },
        {
          title: 'Documentation',
          description:
            'Provide installation guides, technical references and practical examples.',
        },
      ],
    },
    {
      title: 'Planned',
      status: 'planned',
      items: [
        {
          title: 'Advanced Flaky Test Analysis',
          description:
            'Improve the detection of unstable tests through historical execution data.',
        },
        {
          title: 'Test Execution Analytics',
          description:
            'Analyze execution times, failure patterns and historical success rates.',
        },
        {
          title: 'Multilingual Scenarios',
          description:
            'Support additional languages for writing executable test scenarios.',
        },
        {
          title: 'Additional Reporting Integrations',
          description:
            'Extend the reporting architecture with additional formats and integrations.',
        },
        {
          title: 'Automated Documentation Generation',
          description:
            'Generate technical documentation from executable scenarios and their results.',
        },
      ],
    },
  ];
}