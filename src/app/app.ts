import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { BarraAcessibilidadeComponent } from './components/barra-acessibilidade/barra-acessibilidade.component';
import { VlibrasComponent } from './components/vlibras/vlibras';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet, BarraAcessibilidadeComponent, VlibrasComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  @ViewChild('menuToggle', { static: true })
  private menuToggleRef!: ElementRef<HTMLElement>;

  @ViewChild('menuPrincipal', { static: true })
  private menuPrincipalRef!: ElementRef<HTMLElement>;

  isMenuOpen = false;

  toggleMenu(event?: Event): void {
    event?.stopPropagation();
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  @HostListener('document:click', ['$event'])
  handleDocumentClick(event: MouseEvent): void {
    if (!this.isMenuOpen) {
      return;
    }

    const target = event.target as Node;
    const toggleEl = this.menuToggleRef?.nativeElement;
    const menuEl = this.menuPrincipalRef?.nativeElement;

    if (toggleEl?.contains(target) || menuEl?.contains(target)) {
      return;
    }

    this.isMenuOpen = false;
  }
}
