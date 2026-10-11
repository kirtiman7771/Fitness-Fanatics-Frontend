
import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AuthService } from '../../../../core/services/auth.service';
import { AuthResponse } from '../../../../core/models/auth.model';
import { MembershipService } from '../../../../core/services/membership.service';
import { Membership } from '../../../../core/models/membership.model';

@Component({
  selector: 'app-member-dashboard',
  imports: [RouterLink, DatePipe, DecimalPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  private readonly authService = inject(AuthService);
  private readonly membershipService = inject(MembershipService);

  member = signal<AuthResponse | null>(null);
  loading = signal(true);
  errorMessage = signal('');

  memberships = signal<Membership[]>([]);
  membershipLoading = signal(true);
  membershipError = signal('');

  constructor() {
    this.authService.getCurrentUser().subscribe({
      next: (response) => {
        this.member.set(response);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set(
          'Unable to load your account details. Please log in again.'
        );
        this.loading.set(false);
      }
    });

    this.loadMemberships();
  }

  private loadMemberships(): void {
    this.membershipLoading.set(true);
    this.membershipError.set('');

    this.membershipService.getMyMemberships().subscribe({
      next: (memberships) => {
        this.memberships.set(memberships);
        this.membershipLoading.set(false);
      },
      error: () => {
        this.membershipError.set(
          'Unable to load your memberships. Please try again later.'
        );
        this.membershipLoading.set(false);
      }
    });
  }
}