/* Grand Life Supper Club — main.js */

'use strict';

/* ============================================================
   CAROUSEL
   ============================================================ */

class Carousel {
  constructor(el) {
    this.el    = el;
    this.track = el.querySelector('.carousel-track');
    this.slides = Array.from(el.querySelectorAll('.carousel-slide'));
    this.total  = this.slides.length;
    this.current = 0;

    if (this.total < 2) return;

    this.dotsEl = el.querySelector('.carousel-dots');
    this.prevEl = el.querySelector('.carousel-prev');
    this.nextEl = el.querySelector('.carousel-next');

    this.buildDots();
    this.bindEvents();
    this.update();
  }

  buildDots() {
    if (!this.dotsEl) return;
    this.slides.forEach((_, i) => {
      const btn = document.createElement('button');
      btn.className = 'carousel-dot' + (i === 0 ? ' is-active' : '');
      btn.setAttribute('aria-label', 'Slide ' + (i + 1));
      btn.addEventListener('click', () => this.goTo(i));
      this.dotsEl.appendChild(btn);
    });
    this.dots = Array.from(this.dotsEl.querySelectorAll('.carousel-dot'));
  }

  bindEvents() {
    if (this.prevEl) this.prevEl.addEventListener('click', () => this.goTo(this.current - 1));
    if (this.nextEl) this.nextEl.addEventListener('click', () => this.goTo(this.current + 1));

    // Touch / swipe
    let startX = 0;
    this.track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    this.track.addEventListener('touchend', e => {
      const dx = startX - e.changedTouches[0].clientX;
      if (Math.abs(dx) > 36) this.goTo(this.current + (dx > 0 ? 1 : -1));
    });

    // Keyboard (when focused)
    this.el.setAttribute('tabindex', '0');
    this.el.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft')  this.goTo(this.current - 1);
      if (e.key === 'ArrowRight') this.goTo(this.current + 1);
    });

    // Auto-play (pause on hover)
    this.startAuto();
    this.el.addEventListener('mouseenter', () => this.stopAuto());
    this.el.addEventListener('mouseleave', () => this.startAuto());
  }

  startAuto() {
    this.stopAuto();
    this.timer = setInterval(() => this.goTo(this.current + 1), 5000);
  }

  stopAuto() {
    if (this.timer) clearInterval(this.timer);
  }

  goTo(index) {
    this.current = ((index % this.total) + this.total) % this.total;
    this.update();
  }

  update() {
    this.track.style.transform = `translateX(-${this.current * 100}%)`;
    if (this.dots) {
      this.dots.forEach((dot, i) => dot.classList.toggle('is-active', i === this.current));
    }
  }
}

/* ============================================================
   LIGHTBOX GALLERY
   ============================================================ */

class Lightbox {
  constructor() {
    this.el = document.getElementById('lightbox');
    if (!this.el) return;

    this.imgEl     = this.el.querySelector('.lightbox-img');
    this.captionEl = this.el.querySelector('.lightbox-caption');
    this.closeEl   = this.el.querySelector('.lightbox-close');
    this.prevEl    = this.el.querySelector('.lightbox-prev');
    this.nextEl    = this.el.querySelector('.lightbox-next');

    this.images  = [];
    this.current = 0;

    this.bindGalleries();
    this.bindControls();
  }

  bindGalleries() {
    document.querySelectorAll('.gallery').forEach(gallery => {
      const items = Array.from(gallery.querySelectorAll('.gallery-item'));
      items.forEach((item, i) => {
        const img = item.querySelector('img');
        if (!img) return;

        item.addEventListener('click', () => {
          // Rebuild images list from the gallery at click time (in case of dynamic content)
          this.images = Array.from(gallery.querySelectorAll('.gallery-item img')).map(im => ({
            src: im.src,
            alt: im.alt || '',
          }));
          this.open(i);
        });
      });
    });
  }

  bindControls() {
    if (this.closeEl) this.closeEl.addEventListener('click', () => this.close());
    if (this.prevEl)  this.prevEl.addEventListener('click',  () => this.navigate(-1));
    if (this.nextEl)  this.nextEl.addEventListener('click',  () => this.navigate(1));

    // Click backdrop to close
    this.el.addEventListener('click', e => {
      if (e.target === this.el) this.close();
    });

    // Keyboard
    document.addEventListener('keydown', e => {
      if (!this.el.classList.contains('is-open')) return;
      if (e.key === 'Escape')     this.close();
      if (e.key === 'ArrowLeft')  this.navigate(-1);
      if (e.key === 'ArrowRight') this.navigate(1);
    });

    // Touch swipe
    let startX = 0;
    this.el.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    this.el.addEventListener('touchend', e => {
      const dx = startX - e.changedTouches[0].clientX;
      if (Math.abs(dx) > 40) this.navigate(dx > 0 ? 1 : -1);
    });
  }

  open(index) {
    this.current = index;
    this.render();
    this.el.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    this.closeEl && this.closeEl.focus();
  }

  close() {
    this.el.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  navigate(dir) {
    this.current = ((this.current + dir) + this.images.length) % this.images.length;
    this.render();
  }

  render() {
    const { src, alt } = this.images[this.current];
    if (this.imgEl)     { this.imgEl.src = src; this.imgEl.alt = alt; }
    if (this.captionEl) { this.captionEl.textContent = alt; }
  }
}

/* ============================================================
   INIT
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.carousel').forEach(el => new Carousel(el));
  new Lightbox();
});
