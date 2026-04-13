import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="bg-white border-t border-gray-200">
      <div class="max-w-7xl mx-auto px-4 py-4 text-sm text-gray-600 text-center">
        © {{ year }} ShopHub. Built with Angular, Express, and MongoDB.
      </div>
    </footer>
  `
})
export class FooterComponent {
  public readonly year = new Date().getFullYear();
}
