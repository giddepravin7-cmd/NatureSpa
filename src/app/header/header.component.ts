import { Component, OnInit, OnDestroy, HostListener, ElementRef, Renderer2, Inject } from '@angular/core';
import { Router } from '@angular/router';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit, OnDestroy {
  isMenuOpen = false;
  isScrolled = false;
  private readonly SCROLL_THRESHOLD = 50;

  constructor(
    private router: Router,
    private elementRef: ElementRef,
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: Document
  ) {}

  ngOnInit(): void {
    this.checkScrollPosition();
  }

  ngOnDestroy(): void {
    if (this.isMenuOpen) {
      this.renderer.removeStyle(this.document.body, 'overflow');
      this.renderer.removeClass(this.document.body, 'mobile-menu-open');
    }
  }

  @HostListener('window:scroll') onWindowScroll(): void {
    this.checkScrollPosition();
  }

  @HostListener('window:resize') onWindowResize(): void {
    if (window.innerWidth > 768 && this.isMenuOpen) {
      this.closeMenu();
    }
  }

  @HostListener('document:keydown.escape') onEscapeKey(): void {
    if (this.isMenuOpen) this.closeMenu();
  }

  @HostListener('document:click', ['$event']) onDocumentClick(event: Event): void {
    const target = event.target as HTMLElement;
    const navbar = this.elementRef.nativeElement;
    if (this.isMenuOpen && !navbar.contains(target)) this.closeMenu();
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
    this.updateBodyScroll();

    const navbar = this.elementRef.nativeElement.querySelector('.navbar');
    if (navbar) {
      this.isMenuOpen ? this.renderer.addClass(navbar, 'menu-open')
                      : this.renderer.removeClass(navbar, 'menu-open');
    }
    this.announceMenuState();
  }

  closeMenu(): void {
    if (!this.isMenuOpen) return;
    this.isMenuOpen = false;
    this.updateBodyScroll();

    const navbar = this.elementRef.nativeElement.querySelector('.navbar');
    if (navbar) this.renderer.removeClass(navbar, 'menu-open');
  }

  onBookNow(): void {
    this.closeMenu();
    this.scrollToSection('booking');
    this.trackEvent('book_now_clicked', 'header');
  }

  onNavLinkClick(event: Event, sectionId: string): void {
    event.preventDefault();
    this.scrollToSection(sectionId.replace('#', ''));
    this.closeMenu();
    this.trackEvent('nav_link_clicked', sectionId);
  }

  private scrollToSection(sectionId: string): void {
    const element = this.document.getElementById(sectionId);
    if (!element) return;

    const headerHeight = this.elementRef.nativeElement.getBoundingClientRect().height;
    const targetPosition = element.offsetTop - headerHeight - 20;

    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
  }

  private updateBodyScroll(): void {
    const body = this.document.body;
    if (this.isMenuOpen) {
      this.renderer.addClass(body, 'mobile-menu-open');
      this.renderer.setStyle(body, 'overflow', 'hidden');
    } else {
      this.renderer.removeClass(body, 'mobile-menu-open');
      this.renderer.removeStyle(body, 'overflow');
    }
  }

  private announceMenuState(): void {
    const announcement = this.isMenuOpen ? 'Menu opened' : 'Menu closed';
    const el = this.renderer.createElement('div');
    this.renderer.setAttribute(el, 'aria-live', 'polite');
    this.renderer.setAttribute(el, 'aria-atomic', 'true');
    this.renderer.addClass(el, 'sr-only');
    this.renderer.setProperty(el, 'textContent', announcement);
    this.renderer.appendChild(this.document.body, el);

    setTimeout(() => {
      if (this.document.body.contains(el)) {
        this.renderer.removeChild(this.document.body, el);
      }
    }, 1000);
  }

  private trackEvent(action: string, label: string): void {
    console.log(`Event tracked: ${action} - ${label}`);
  }

  private checkScrollPosition(): void {
    const scrollTop = window.pageYOffset || this.document.documentElement.scrollTop || 0;
    this.isScrolled = scrollTop > this.SCROLL_THRESHOLD;
  }

  onServiceClick(serviceType: string): void {
    this.closeMenu();
    this.trackEvent('service_clicked', serviceType);
    this.scrollToSection(serviceType);
  }

  get menuItems() {
    return [
      { label: 'Home', link: '#home', id: 'home' },
      { label: 'About', link: '#about', id: 'about' },
      { label: 'Services', link: '#services', id: 'services' },
      { label: 'Packages', link: '#packages', id: 'packages' },
      { label: 'Gallery', link: '#gallery', id: 'gallery' },
      { label: 'Contact', link: '#contact', id: 'contact' }
    ];
  }

  get serviceItems() {
    return [
      { label: 'Massages', link: '#massages', id: 'massages' },
      { label: 'Facials', link: '#facials', id: 'facials' },
      { label: 'Body Treatments', link: '#body-treatments', id: 'body-treatments' },
      { label: 'Wellness Programs', link: '#wellness', id: 'wellness' }
    ];
  }
}
