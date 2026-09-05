import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

import { MembershipPlan } from '../models/membership-plan.model';

@Injectable({
  providedIn: 'root'
})
export class MembershipPlanService {

  private readonly membershipPlans: MembershipPlan[] = [

    {
      id: 1,
      name: 'Monthly',
      duration: '1 Month',
      price: 1000,
      description: 'Perfect for getting started with your fitness journey.',
      features: [
        'Full gym access',
        'Modern equipment',
        'Cardio & strength area',
        'Locker facility'
      ]
    },

    {
      id: 2,
      name: 'Quarterly',
      duration: '3 Months',
      price: 2500,
      description: 'A great choice for building consistency.',
      popular: true,
      features: [
        'Full gym access',
        'Modern equipment',
        'Cardio & strength area',
        'Locker facility',
        'Fitness guidance'
      ]
    },

    {
      id: 3,
      name: 'Half-Yearly',
      duration: '6 Months',
      price: 4500,
      description: 'Stay committed and make serious progress.',
      features: [
        'Full gym access',
        'Modern equipment',
        'Cardio & strength area',
        'Locker facility',
        'Fitness guidance',
        'Progress tracking'
      ]
    },

    {
      id: 4,
      name: 'Yearly',
      duration: '12 Months',
      price: 8000,
      description: 'The best value for long-term commitment.',
      features: [
        'Full gym access',
        'Modern equipment',
        'Cardio & strength area',
        'Locker facility',
        'Fitness guidance',
        'Progress tracking',
        'Priority support'
      ]
    }

  ];

  getMembershipPlans(): Observable<MembershipPlan[]> {
    return of(this.membershipPlans);
  }

}