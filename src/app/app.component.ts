import { InvestmentResultComponent } from './investment-result/investment-result.component';
import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { UserInputComponent } from './user-input/user-input.component';
import { investmentData } from './models/investmentData';
import { InvestmentResultService } from './_services/investment-result.service';
import { investmentResult } from './models/investmentResult';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, UserInputComponent, InvestmentResultComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {
}
