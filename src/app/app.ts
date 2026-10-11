import { Component, signal } from '@angular/core';
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  mobileMenuOpen = signal(false);

  isLoggedIn = signal(false);
  loggedInEmail = signal('');

  constructor(private readonly router: Router) {
    this.refreshAuthState();

    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd)
      )
      .subscribe(() => this.refreshAuthState());
  }

  private refreshAuthState(): void {
    const token = sessionStorage.getItem('ff_auth_token');
    const email = sessionStorage.getItem('ff_auth_email');

    this.isLoggedIn.set(!!token);
    this.loggedInEmail.set(email ?? '');
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  logout(): void {
    sessionStorage.removeItem('ff_auth_token');
    sessionStorage.removeItem('ff_auth_email');
    sessionStorage.removeItem('ff_auth_role');

    this.isLoggedIn.set(false);
    this.loggedInEmail.set('');
    this.closeMobileMenu();

    void this.router.navigate(['/']);
  }
}