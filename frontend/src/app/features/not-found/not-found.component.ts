import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="bg-white rounded-lg shadow p-8 text-center max-w-xl mx-auto">
      <h1 class="text-4xl font-bold text-gray-800 mb-3">404</h1>
      <p class="text-gray-600 mb-5">The page you are looking for does not exist.</p>
      <a routerLink="/" class="bg-accent text-white px-4 py-2 rounded">Back to Home</a>
    </section>
  `
})
export class NotFoundComponent {}
