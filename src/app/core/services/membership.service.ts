import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Membership } from '../models/membership.model';

@Injectable({
  providedIn: 'root'
})
export class MembershipService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/api/memberships';

  getMyMemberships(): Observable<Membership[]> {
    return this.http.get<Membership[]>(`${this.apiUrl}/me`);
  }

  createMyMembership(membershipPlanId: number): Observable<Membership> {
    return this.http.post<Membership>(
      `${this.apiUrl}/me`,
      { membershipPlanId }
    );
  }
}