import { Component, OnInit, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Router } from '@angular/router';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { MembershipPlan } from '../../../../core/models/membership-plan.model';
import { MembershipPlanService } from '../../../../core/services/membership-plan.service';
import { MembershipService } from '../../../../core/services/membership.service';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-membership-plans',
  imports: [PageHeader, DecimalPipe],
  templateUrl: './membership-plans.html',
  styleUrl: './membership-plans.scss'
})
export class MembershipPlans implements OnInit {
  private readonly membershipPlanService = inject(MembershipPlanService);
  private readonly membershipService = inject(MembershipService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  plans = signal<MembershipPlan[]>([]);
  selectedPlan = signal<number | null>(null);

  purchasing = signal(false);
  purchasingPlanId = signal<number | null>(null);
  errorMessage = signal('');
  successMessage = signal('');

  ngOnInit(): void {
    this.membershipPlanService.getMembershipPlans().subscribe({
      next: (plans) => {
        this.plans.set(plans.filter((plan) => plan.active));
      },
      error: (error) => {
        console.error('Failed to load membership plans:', error);
        this.errorMessage.set(
          'Unable to load membership plans. Please try again later.'
        );
      }
    });
  }

  selectPlan(planId: number): void {
    if (this.purchasing()) {
      return;
    }

    this.errorMessage.set('');
    this.successMessage.set('');

    if (this.selectedPlan() === planId) {
      this.selectedPlan.set(null);
    } else {
      this.selectedPlan.set(planId);
    }
  }

  startMembership(): void {
    const planId = this.selectedPlan();

    if (planId === null || this.purchasing()) {
      return;
    }

    const token = sessionStorage.getItem('ff_auth_token');

    if (!token) {
      void this.router.navigate(['/login']);
      return;
    }

    this.purchasing.set(true);
    this.purchasingPlanId.set(planId);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.authService.getCurrentUser().subscribe({
      next: (user) => {
        if (user.role !== 'MEMBER') {
          this.purchasing.set(false);
          this.purchasingPlanId.set(null);
          this.errorMessage.set(
            'Only member accounts can start a membership.'
          );
          return;
        }

        this.membershipService.createMyMembership(planId).subscribe({
          next: (membership) => {
            this.successMessage.set(
              `Your ${membership.planName} membership has been created successfully.`
            );

            void this.router.navigate(['/dashboard']);
          },
          error: (error) => {
            console.error('Failed to create membership:', error);

            this.errorMessage.set(
              error.error?.message ??
              'Unable to start your membership. Please try again.'
            );

            this.purchasing.set(false);
            this.purchasingPlanId.set(null);
          }
        });
      },
      error: (error) => {
        console.error('Failed to verify current user:', error);

        sessionStorage.removeItem('ff_auth_token');
        sessionStorage.removeItem('ff_auth_email');
        sessionStorage.removeItem('ff_auth_role');

        this.purchasing.set(false);
        this.purchasingPlanId.set(null);

        void this.router.navigate(['/login']);
      }
    });
  }

  getDurationLabel(durationInDays: number): string {
    if (durationInDays === 30) {
      return '1 Month';
    }

    if (durationInDays === 90) {
      return '3 Months';
    }

    if (durationInDays === 180) {
      return '6 Months';
    }

    if (durationInDays === 365) {
      return '12 Months';
    }

    return `${durationInDays} Days`;
  }
}