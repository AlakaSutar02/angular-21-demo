import { Directive, ElementRef, HostListener, input } from '@angular/core';

@Directive({
  selector: '[appTooltip]',
  standalone: true,
})
export class TooltipDirective {
  tooltipText = input.required<string>({ alias: 'appTooltip' });
  private isVisible = false;
  private tooltipElement: HTMLElement | null = null;

  constructor(private el: ElementRef) {}

  @HostListener('mouseenter') showTooltip() {}

  @HostListener('mouseleave') hideTooltip() {}

  createTooltip() {
    if (!this.tooltipText) return;
    this.tooltipElement = document.createElement('div');
    this.tooltipElement.textContent = this.tooltipText();
    this.tooltipElement.className = 'custom-tooltip';
    this.el.nativeElement.appendchild(this.tooltipElement);
  }

  removetooltip() {
    if (this.tooltipElement) {
      this.el.nativeElement.removeChild(this.tooltipElement);
      this.tooltipElement = null;
    }
  }
}
