import {
  Component,
  OnInit,
  inject,
  signal
} from '@angular/core';

import { DecimalPipe } from '@angular/common';

import { PageHeader } from '../../../../shared/components/page-header/page-header';

import { MembershipPlan } from '../../../../core/models/membership-plan.model';
import { MembershipPlanService } from '../../../../core/services/membership-plan.service';

@Component({
  selector: 'app-membership-plans',

  imports: [
    PageHeader,
    DecimalPipe
  ],

  templateUrl: './membership-plans.html',

  styleUrl: './membership-plans.scss'
})
export class MembershipPlans implements OnInit {

  private readonly membershipPlanService = inject(
    MembershipPlanService
  );

  plans = signal<MembershipPlan[]>([]);

  selectedPlan = signal<number | null>(null);

  ngOnInit(): void {

    this.membershipPlanService
      .getMembershipPlans()
      .subscribe((plans) => {
        this.plans.set(plans);
      });

  }

  selectPlan(planId: number): void {
    this.selectedPlan.set(planId);
  }

}