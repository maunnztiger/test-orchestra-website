import { Component } from '@angular/core';

interface DocumentationSection {
  id: string;
  title: string;
  description: string;
  details?: string[];
  code?: string;
  note?: string;
}

@Component({
  selector: 'app-documentation',
  imports: [],
  templateUrl: './documentation.html',
  styleUrl: './documentation.scss',
})
export class Documentation {
  readonly sections: DocumentationSection[] = [
    {
      id: 'overview',
      title: 'Overview',
      description:
        'TestOrchestra is a TypeScript-based test automation framework that connects executable Markdown scenarios, browser automation, reporting and documentation.',
      details: [
        'Markdown describes the expected behavior.',
        'The parser transforms scenarios into executable instructions.',
        'The Step Registry resolves matching step definitions.',
        'Playwright performs browser interactions.',
        'Reporting exporters process the execution results.',
      ],
      note:
        'TestOrchestra can be integrated into existing development workflows without requiring a specific development methodology.',
    },
    {
      id: 'markdown-syntax',
      title: 'Markdown Syntax',
      description:
        'Test scenarios are written in Markdown files and organized using feature headings, scenario headings, tags and executable steps.',
      details: [
        'GEGEBEN – Define an initial condition.',
        'WENN – Perform an action.',
        'DANN – Verify an expected result.',
        'UND – Add another step.',
      ],
      code: `# Feature

@QTO-2
@Login

## Szenario: Überprüfen, ob Login funktioniert

**GEGEBEN** der Nutzer öffnet die Startseite von Saucedemo
**WENN** der Nutzer sich auf der Startseite einloggt
**UND** den Login-Button drückt
**DANN** ist in dem Fenster die Produktseite geöffnet`,
      note:
        'The example uses the German keywords currently used by the TestOrchestra example scenarios.',
    },
    {
      id: 'step-definitions',
      title: 'Step Definitions',
      description:
        'Step definitions connect individual Markdown instructions with executable TypeScript functions.',
      code: `import { GEGEBEN } from "./utils/stepApi";
import type { CustomWorld } from "../world/customworld";

GEGEBEN(
  "der Nutzer öffnet die Startseite von Saucedemo",
  async function (this: CustomWorld) {
    await this.pm.navigateTo().sauceLabsStartPage();
  }
);`,
      note:
        'Use regular async functions when accessing the execution context through this.',
    },
    {
      id: 'parameters',
      title: 'Parameters',
      description:
        'Parameter placeholders allow step definitions to accept different input values while reusing the same implementation.',
      details: [
        '{string} – Text values passed as strings.',
        '{int} – Integer values.',
        '{float} – Decimal numbers.',
        '{boolean} – Boolean values.',
      ],
      code: `UND(
  "links oben befindet sich die Überschrift {string}",
  async function (this: CustomWorld, title: string) {
    await this.pm.makeloginAction()
      .verifyProductPageTitle(title);
  }
);`,
      note:
        'The Markdown value "Products" is passed to the implementation as a TypeScript string.',
    },
    {
      id: 'data-tables',
      title: 'Data Tables',
      description:
        'Markdown tables allow structured data to be passed directly to a step definition.',
      code: `**UND** der User sieht eine Liste mit den Produkten
| Products |
|----------|
| Sauce Labs Backpack |
| Sauce Labs Bike Light |
| Sauce Labs Bolt T-Shirt |
| Sauce Labs Fleece Jacket |
| Sauce Labs Onesie |
| Test.allTheThings() T-Shirt (Red) |`,
      details: [
        'Define structured test data within a scenario.',
        'Pass the table to a step definition.',
        'Access expected values using table.asList().',
        'Compare expected values with application data.',
      ],
      note:
        'The login example compares the complete product list, including the order of its entries.',
    },
    {
      id: 'custom-world',
      title: 'Custom World',
      description:
        'CustomWorld provides the execution context used by step definitions during a scenario.',
      details: [
        'Access the Playwright browser.',
        'Access the browser context.',
        'Access the current page.',
        'Access page objects through the PageManager.',
        'Support test lifecycle hooks.',
      ],
      code: `WENN(
  "der Nutzer sich auf der Startseite einloggt",
  async function (this: CustomWorld) {
    await this.pm.makeloginAction()
      .loginAsGeneralUser();
  }
);`,
      note:
        'The PageManager provides a central access point for page objects and browser actions.',
    },
    {
      id: 'step-generator',
      title: 'Step Definition Generator',
      description:
        'The generator analyzes Markdown scenarios and identifies step definitions that are missing from the implementation.',
      details: [
        'Analyze Markdown scenarios.',
        'Identify existing step definitions.',
        'Detect missing implementations.',
        'Generate TypeScript function templates.',
        'Preserve existing step implementations.',
      ],
      code: `# Preview missing steps

npm run generate-steps -- scenarios/login.md

# Write missing step definitions

npm run generate-steps -- scenarios/login.md --write`,
      note:
        'Use the preview mode before writing changes. Generated function templates still require implementation.',
    },
    {
      id: 'cli-reference',
      title: 'CLI Reference',
      description:
        'The command-line interface provides access to the TestOrchestra execution engine.',
      code: `# Execute all scenarios

npm run testorchestra -- run scenarios/

# Execute login scenarios

npm run testorchestra -- run scenarios/ --tags Login

# Execute filter scenarios

npm run testorchestra -- run scenarios/ --tags Filters

# Execute order scenarios

npm run testorchestra -- run scenarios/ --tags Order`,
      note:
        'Execute these commands from the root directory of the TestOrchestra repository.',
    },
    {
      id: 'npm-scripts',
      title: 'npm Scripts',
      description:
        'The repository provides predefined npm scripts for development, test execution and code quality.',
      code: `# Build the execution engine

npm run build

# Build the database package

npm run build:database

# Run all scenarios

npm run run

# Run login scenarios

npm run login

# Run filter scenarios

npm run filters

# Run unit tests

npm run tests

# Check code quality

npm run lint

# Check formatting

npm run format:check

# Format source files

npm run format`,
    },
    {
      id: 'reporting',
      title: 'Reporting',
      description:
        'TestOrchestra separates test execution from reporting through dedicated exporters and integrations.',
      details: [
        'JSON – Structured execution data.',
        'JUnit XML – Test results for compatible CI systems.',
        'Robot Framework XML – Compatible reporting output.',
        'Xray Cloud – Test management and execution reporting.',
        'PostgreSQL – Persistent test execution data.',
      ],
      note:
        'Individual reporting integrations may require additional configuration and credentials.',
    },
    {
      id: 'integrations',
      title: 'Integrations',
      description:
        'TestOrchestra connects test automation with existing development and quality engineering tools.',
      details: [
        'Playwright – Browser automation.',
        'TypeScript – Step implementations.',
        'GitHub Actions – Continuous integration.',
        'Xray Cloud – Test management.',
        'Confluence – Scenario documentation.',
        'PostgreSQL – Execution history.',
        'Vitest – Framework unit testing.',
      ],
    },
    {
      id: 'platform',
      title: 'Dashboard and Platform',
      description:
        'The TestOrchestra platform is under development. It includes a dashboard, an API and an execution worker.',
      details: [
        'Dashboard Web – User interface.',
        'Dashboard API – Backend services.',
        'Execution Worker – Test execution jobs.',
        'Database – Shared persistence layer.',
      ],
      code: `# Start the platform

npm run start:platform

# Stop the platform

npm run stop:platform

# Start the dashboard

npm run start:dashboard

# Stop the dashboard

npm run stop:dashboard

# Start dashboard development

npm run dev:dashboard`,
      note:
        'The platform start and stop commands require Docker Compose. Platform functionality is still evolving.',
    },
  ];
}