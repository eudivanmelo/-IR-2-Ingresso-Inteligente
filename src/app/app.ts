import { Component } from '@angular/core';
import { Checkout } from './components/checkout/checkout';

@Component({
  selector: 'app-root',
  imports: [Checkout],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
