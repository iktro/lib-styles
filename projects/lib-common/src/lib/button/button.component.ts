import { Component } from '@angular/core';

@Component({
  selector: 'lib-button',
  standalone: true,
  template: `<button class="lib-button"><ng-content></ng-content></button>`,
  styleUrls: ['./button.component.scss']
})
export class ButtonComponent {}
