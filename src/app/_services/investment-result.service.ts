import { Injectable, signal } from '@angular/core';
import { investmentData } from '../models/investmentData';
import { investmentResult } from '../models/investmentResult';

@Injectable({
  providedIn: 'root',
})
export class InvestmentResultService {
  resultData=signal<investmentResult[]>([]);

  calculateInvestmentResults(data: investmentData) {
    const annualData:investmentResult[] = [];
    let investmentValue = data.initialInvestment;
    for (let i = 0; i < data.duration; i++) {
      const year = i + 1;
      const interestEarnedInYear =
        investmentValue * (data.expectedReturn / 100);
      investmentValue += interestEarnedInYear + data.annualInvestment;
      const totalInterest =
        investmentValue - data.annualInvestment * year - data.initialInvestment;
      annualData.push({
        year: year,
        interest: interestEarnedInYear,
        valueEndOfYear: investmentValue,
        annualInvestment: data.annualInvestment,
        totalInterest: totalInterest,
        totalAmountInvested:
          data.initialInvestment + data.annualInvestment * year,
      });
    }
    this.resultData.set(annualData);
    return annualData;
  }
}
