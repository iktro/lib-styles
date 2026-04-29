import { Component } from '@angular/core';
import { ButtonComponent } from '@lib-common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ButtonComponent],
  template: `
    <div class="container">
      <h1>App Order</h1>
      <lib-button>Order Button</lib-button>
    </div>
  `,
  styles: [`
    .container {
      padding: 40px;
      text-align: center;
    }

    .container h1 {
      color: #333;
      margin-bottom: 30px;
    }
  `]
})
export class AppComponent {}
