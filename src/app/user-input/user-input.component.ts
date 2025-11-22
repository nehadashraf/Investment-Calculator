import { investmentResult } from './../models/investmentResult';
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestmentResultService } from '../_services/investment-result.service';
import { investmentData } from '../models/investmentData';

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css',
})
export class UserInputComponent {

  data: investmentData = {
    initialInvestment: 0,
    annualInvestment: 0,
    expectedReturn: 0,
    duration: 0,
  };
  constructor(private investmentResultService: InvestmentResultService) {}
  onCalculate() {
    this.investmentResultService.calculateInvestmentResults(this.data);
  }
}
