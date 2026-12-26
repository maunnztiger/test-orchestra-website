import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { GettingStarted } from './pages/getting-started/getting-started';
import { Documentation } from './pages/documentation/documentation';
import { Examples } from './pages/examples/examples';
import { Roadmap } from './pages/roadmap/roadmap';
import { About } from './pages/about/about';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'TestOrchestra | Open Source Test Automation',
  },
  {
    path: 'getting-started',
    component: GettingStarted,
    title: 'Getting Started | TestOrchestra',
  },
  {
    path: 'documentation',
    component: Documentation,
    title: 'Documentation | TestOrchestra',
  },
  {
    path: 'examples',
    component: Examples,
    title: 'Examples | TestOrchestra',
  },
  {
    path: 'roadmap',
    component: Roadmap,
    title: 'Roadmap | TestOrchestra',
  },
  {
    path: 'about',
    component: About,
    title: 'About | TestOrchestra',
  },
  {
    path: '**',
    redirectTo: '',
  },
];