import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { MembershipPlan } from '../models/membership-plan.model';

@Injectable({
  providedIn: 'root'
})
export class MembershipPlanService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    'http://localhost:8080/api/membership-plans';

  getMembershipPlans(): Observable<MembershipPlan[]> {
    return this.http.get<MembershipPlan[]>(this.apiUrl);
  }
}