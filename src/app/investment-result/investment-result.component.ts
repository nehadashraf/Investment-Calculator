import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, effect, Input, signal } from '@angular/core';
import { investmentResult } from '../models/investmentResult';
import { InvestmentResultService } from '../_services/investment-result.service';

@Component({
  selector: 'app-investment-result',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './investment-result.component.html',
  styleUrl: './investment-result.component.css',
})
export class InvestmentResultComponent {
  constructor(public investmentResultService: InvestmentResultService) {
  }
}
