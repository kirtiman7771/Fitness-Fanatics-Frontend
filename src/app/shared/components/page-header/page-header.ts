import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  imports: [],
  templateUrl: './page-header.html',
  styleUrl: './page-header.scss'
})
export class PageHeader {

  eyebrow = input('Fitness Fanatics');

  title = input('');

  highlight = input('');

  description = input('');

}