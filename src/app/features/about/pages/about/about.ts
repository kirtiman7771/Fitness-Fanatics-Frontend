import { Component } from '@angular/core';
import { PageHeader } from '../../../../shared/components/page-header/page-header';

@Component({
  selector: 'app-about',
  imports: [
    PageHeader
  ],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {}