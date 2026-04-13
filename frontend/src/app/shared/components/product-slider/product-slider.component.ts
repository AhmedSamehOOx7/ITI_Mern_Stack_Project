import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnDestroy, Output, ViewChild } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../../core/models/product.model';

@Component({
  selector: 'app-product-slider',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink],
  styles: [
    `
      .slider-enter {
        animation: sliderEnter 0.5s ease;
      }

      @keyframes sliderEnter {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
    `
  ],
  template: `
    <section class="slider-enter rounded-2xl bg-white p-5 shadow-lg" *ngIf="products.length > 0">
      <div class="mb-4 flex items-center justify-between">
        <div>
          <h2 class="text-2xl font-black text-slate-900">Featured Products</h2>
          <p class="text-sm text-slate-600">Swipe or use arrows to explore products</p>
        </div>

        <div class="flex items-center gap-2">
          <button
            type="button"
            class="rounded-xl border border-slate-300 px-3 py-2 text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100"
            (click)="slideLeft()"
          >
            ◀
          </button>
          <button
            type="button"
            class="rounded-xl border border-slate-300 px-3 py-2 text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100"
            (click)="slideRight()"
          >
            ▶
          </button>
        </div>
      </div>

      <div
        #track
        class="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 transition-all duration-300"
        style="scrollbar-width: thin"
        (mouseenter)="pauseAutoSlide()"
        (mouseleave)="resumeAutoSlide()"
      >
        <article
          *ngFor="let product of products"
          class="w-[260px] min-w-[260px] snap-start overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <a [routerLink]="['/products', product._id]" class="block">
            <img
              [src]="product.images[0] || 'https://placehold.co/600x400?text=No+Image'"
              [alt]="product.title"
              class="h-40 w-full object-cover"
            />
          </a>

          <div class="space-y-3 p-4">
            <a [routerLink]="['/products', product._id]" class="line-clamp-1 text-base font-bold text-slate-900 hover:text-violet-700">
              {{ product.title }}
            </a>

            <div class="flex items-center justify-between">
              <span class="text-lg font-black text-violet-700">{{ product.price | currency }}</span>
              <span class="rounded-full bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800">
                ★ {{ product.averageRating || 0 }}
              </span>
            </div>

            <button
              type="button"
              class="w-full rounded-xl bg-gradient-to-r from-fuchsia-600 via-violet-600 to-cyan-600 px-3 py-2 text-sm font-semibold text-white transition hover:shadow-md"
              (click)="addToCart.emit(product)"
            >
              Add To Cart
            </button>
          </div>
        </article>
      </div>
    </section>
  `
})
export class ProductSliderComponent implements AfterViewInit, OnDestroy {
  @Input({ required: true }) products: Product[] = [];
  @Output() addToCart = new EventEmitter<Product>();

  @ViewChild('track') private trackRef?: ElementRef<HTMLDivElement>;
  private autoSlideTimer: ReturnType<typeof setInterval> | null = null;

  ngAfterViewInit(): void {
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
  }

  pauseAutoSlide(): void {
    this.stopAutoSlide();
  }

  resumeAutoSlide(): void {
    this.startAutoSlide();
  }

  slideLeft(): void {
    this.trackRef?.nativeElement.scrollBy({ left: -320, behavior: 'smooth' });
  }

  slideRight(): void {
    this.trackRef?.nativeElement.scrollBy({ left: 320, behavior: 'smooth' });
  }

  private startAutoSlide(): void {
    if (this.autoSlideTimer || !this.trackRef?.nativeElement) {
      return;
    }

    this.autoSlideTimer = setInterval(() => {
      const track = this.trackRef?.nativeElement;
      if (!track) {
        return;
      }

      const nextLeft = track.scrollLeft + 320;
      const maxLeft = track.scrollWidth - track.clientWidth;

      if (nextLeft >= maxLeft) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
        return;
      }

      track.scrollTo({ left: nextLeft, behavior: 'smooth' });
    }, 2800);
  }

  private stopAutoSlide(): void {
    if (!this.autoSlideTimer) {
      return;
    }

    clearInterval(this.autoSlideTimer);
    this.autoSlideTimer = null;
  }
}
