import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  LucideFileText,
  LucideMonitorPlay,
  LucideBraces,
  LucideWandSparkles,
  LucideChartColumn,
  LucideWorkflow,
  type LucideIcon,
} from '@lucide/angular';

import { FeatureCard } from '../../shared/feature-card/feature-card';

interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, FeatureCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  readonly features: Feature[] = [
    {
      title: 'Markdown First',
      description:
        'Write human-readable test scenarios using familiar Markdown syntax. Keep your tests accessible to developers, testers and domain experts.',
      icon: LucideFileText,
    },
    {
      title: 'Powered by Playwright',
      description:
        'Execute browser tests with Playwright and take advantage of auto-waiting, modern locators and browser automation.',
      icon: LucideMonitorPlay,
    },
    {
      title: 'TypeScript Native',
      description:
        'Write step definitions with type safety, intelligent autocompletion and the full capabilities of TypeScript.',
      icon: LucideBraces,
    },
    {
      title: 'Step Generation',
      description:
        'Automatically generate missing step definitions from Markdown scenarios while preserving your existing implementations.',
      icon: LucideWandSparkles,
    },
    {
      title: 'Flexible Reporting',
      description:
        'Export test results to JSON, JUnit, Robot Framework and Xray, or store execution data in PostgreSQL.',
      icon: LucideChartColumn,
    },
    {
      title: 'CI/CD Ready',
      description:
        'Integrate automated tests into GitHub Actions, schedule nightly runs and publish test results automatically.',
      icon: LucideWorkflow,
    },
  ];
}