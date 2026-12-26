import { Component, input } from '@angular/core';
import { LucideDynamicIcon, type LucideIcon } from '@lucide/angular';

@Component({
  selector: 'app-feature-card',
  imports: [LucideDynamicIcon],
  templateUrl: './feature-card.html',
  styleUrl: './feature-card.scss',
})
export class FeatureCard {
  readonly title = input.required<string>();
  readonly description = input.required<string>();
  readonly icon = input.required<LucideIcon>();
}