import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'ui-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ui-button.component.html',
  styleUrls: ['./ui-button.component.scss'],
  exportAs: 'uiButton',
  changeDetection: ChangeDetectionStrategy.Eager,
  host: {
    '[class.full-width]': 'fullWidth()',
  },
})
export class UiButtonComponent {
  label = input.required<string>();
  type = input<'button' | 'submit' | 'reset'>('button');
  variant = input<'primary' | 'secondary' | 'link'>('primary');
  disabled = input<boolean>(false);
  fullWidth = input<boolean>(false);
  loading = input<boolean>(false);
  btnClick = output();

  onClick() {
    this.btnClick.emit();
  }
}
