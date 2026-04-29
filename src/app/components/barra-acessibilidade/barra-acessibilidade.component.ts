import { DOCUMENT } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';

type FontSizeOption = 'small' | 'default' | 'large';

@Component({
  selector: 'app-barra-acessibilidade',
  standalone: true,
  templateUrl: './barra-acessibilidade.component.html',
  styleUrl: './barra-acessibilidade.component.scss'
})
export class BarraAcessibilidadeComponent implements OnInit {
  private readonly document = inject(DOCUMENT);
  private readonly fontStorageKey = 'acessibilidade-fonte';
  private readonly contrastStorageKey = 'acessibilidade-contraste';
  private readonly fontSizes: Record<FontSizeOption, string> = {
    small: '14px',
    default: '16px',
    large: '20px'
  };

  readonly currentFontSize = signal<FontSizeOption>('default');
  readonly currentFontLabel = computed(() => this.currentFontSize());
  readonly isHighContrast = signal(false);

  ngOnInit(): void {
    this.restoreFontSize();
    this.restoreContrast();
  }

  setFontSize(size: FontSizeOption): void {
    this.currentFontSize.set(size);
    this.document.documentElement.style.fontSize = this.fontSizes[size];
    localStorage.setItem(this.fontStorageKey, size);
  }

  toggleContrast(): void {
    const nextValue = !this.isHighContrast();
    this.isHighContrast.set(nextValue);
    this.document.body.classList.toggle('alto-contraste', nextValue);
    localStorage.setItem(this.contrastStorageKey, String(nextValue));
  }

  private restoreFontSize(): void {
    const savedSize = localStorage.getItem(this.fontStorageKey);

    if (this.isFontSizeOption(savedSize)) {
      this.setFontSize(savedSize);
      return;
    }

    this.setFontSize('default');
  }

  private restoreContrast(): void {
    const savedContrast = localStorage.getItem(this.contrastStorageKey) === 'true';
    this.isHighContrast.set(savedContrast);
    this.document.body.classList.toggle('alto-contraste', savedContrast);
  }

  private isFontSizeOption(value: string | null): value is FontSizeOption {
    return value === 'small' || value === 'default' || value === 'large';
  }
}
