import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [NgFor],
  template: `
    <section class="space-y-8">
      <div class="rounded-3xl bg-gradient-to-r from-cyan-600 via-violet-600 to-fuchsia-600 p-8 text-white shadow-xl">
        <p class="text-sm font-semibold uppercase tracking-wider text-cyan-100">Contact Us</p>
        <h1 class="mt-2 text-3xl font-black md:text-4xl">We’re here to help</h1>
        <p class="mt-3 max-w-2xl text-cyan-50">
          Questions, feedback, or support request? Send us a message and we’ll reply as soon as possible.
        </p>
      </div>

      <div class="grid gap-6 lg:grid-cols-3">
        <article *ngFor="let info of contactInfo" class="rounded-2xl bg-white p-6 shadow-lg">
          <h3 class="text-lg font-bold text-slate-900">{{ info.title }}</h3>
          <p class="mt-2 text-slate-600">{{ info.value }}</p>
        </article>
      </div>

      <div class="rounded-2xl bg-white p-6 shadow-lg md:p-8">
        <h2 class="text-2xl font-black text-slate-900">Send Message</h2>
        <p class="mt-2 text-slate-600">This form is currently UI-only and ready to connect to your backend endpoint.</p>

        <form class="mt-6 grid gap-4 md:grid-cols-2">
          <label class="space-y-2 md:col-span-1">
            <span class="text-sm font-semibold text-slate-700">Name</span>
            <input type="text" class="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none ring-violet-300 transition focus:ring-2" placeholder="Your name" />
          </label>

          <label class="space-y-2 md:col-span-1">
            <span class="text-sm font-semibold text-slate-700">Email</span>
            <input type="email" class="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none ring-violet-300 transition focus:ring-2" placeholder="you@example.com" />
          </label>

          <label class="space-y-2 md:col-span-2">
            <span class="text-sm font-semibold text-slate-700">Message</span>
            <textarea rows="6" class="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none ring-violet-300 transition focus:ring-2" placeholder="How can we help?"></textarea>
          </label>

          <div class="md:col-span-2">
            <button type="button" class="rounded-xl bg-gradient-to-r from-fuchsia-600 via-violet-600 to-cyan-600 px-6 py-3 font-semibold text-white shadow-md transition hover:shadow-lg">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  `
})
export class ContactComponent {
  public readonly contactInfo = [
    { title: 'Email', value: 'support@shophub.com' },
    { title: 'Phone', value: '+20 100 000 0000' },
    { title: 'Address', value: 'Nasr City, Cairo, Egypt' }
  ];
}
