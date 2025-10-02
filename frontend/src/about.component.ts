import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `<h1>About Page</h1>
             <a routerLink="/">Go to Home</a>`
})
export class AboutComponent { }
