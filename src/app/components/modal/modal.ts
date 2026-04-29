import { DOCUMENT } from '@angular/common';
import { Component, computed, effect, EventEmitter, HostListener, inject, Input, Output } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

export type ModalSize = 'compact' | 'default' | 'wide' | 'full';

type BaseModalContent = {
  title: string;
  description?: string;
  closeLabel?: string;
  size?: ModalSize;
};

export type ModalTextContent = BaseModalContent & {
  kind: 'text';
  paragraphs: readonly string[];
};

export type ModalYoutubeContent = BaseModalContent & {
  kind: 'youtube';
  url: string;
};

export type ModalPdfContent = BaseModalContent & {
  kind: 'pdf';
  url: string;
};

export type ModalCustomContent = BaseModalContent & {
  kind: 'custom';
};

export type ModalContent =
  | ModalTextContent
  | ModalYoutubeContent
  | ModalPdfContent
  | ModalCustomContent;

@Component({
  selector: 'app-modal',
  standalone: true,
  templateUrl: './modal.html',
  styleUrl: './modal.scss',
})
export class AppModalComponent {
  private readonly document = inject(DOCUMENT);
  private readonly sanitizer = inject(DomSanitizer);

  @Input() visible = false;
  @Input({ required: true }) content!: ModalContent;
  @Input() closeOnOverlay = true;
  @Output() readonly closeRequested = new EventEmitter<void>();

  readonly titleId = computed(() => `${this.slugify(this.content.title)}-modal-title`);
  readonly descriptionId = computed(() =>
    this.content.description ? `${this.slugify(this.content.title)}-modal-description` : null,
  );
  readonly panelSizeClass = computed(() => `app-modal__panel--${this.content.size ?? 'default'}`);
  readonly isMediaContent = computed(() => {
    const content = this.content;
    return content.kind === 'youtube' || content.kind === 'pdf';
  });
  readonly textContent = computed(() => {
    const content = this.content;
    return content.kind === 'text' ? content : null;
  });
  readonly safeResourceUrl = computed<SafeResourceUrl | null>(() => {
    const content = this.content;

    if (content.kind === 'youtube') {
      return this.sanitizer.bypassSecurityTrustResourceUrl(this.toYoutubeEmbedUrl(content.url));
    }

    if (content.kind === 'pdf') {
      return this.sanitizer.bypassSecurityTrustResourceUrl(content.url);
    }

    return null;
  });
  readonly externalUrl = computed(() => {
    const content = this.content;
    return content.kind === 'youtube' || content.kind === 'pdf' ? content.url : null;
  });

  constructor() {
    effect(onCleanup => {
      if (!this.visible) {
        return;
      }

      const body = this.document.body;
      const lockCount = Number(body.dataset['modalLockCount'] ?? '0') + 1;

      body.dataset['modalLockCount'] = String(lockCount);
      body.classList.add('modal-open');

      onCleanup(() => {
        const nextCount = Math.max(Number(body.dataset['modalLockCount'] ?? '1') - 1, 0);

        if (nextCount === 0) {
          delete body.dataset['modalLockCount'];
          body.classList.remove('modal-open');
          return;
        }

        body.dataset['modalLockCount'] = String(nextCount);
      });
    });
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.visible) {
      this.requestClose();
    }
  }

  onOverlayClick(): void {
    if (this.closeOnOverlay) {
      this.requestClose();
    }
  }

  requestClose(): void {
    this.closeRequested.emit();
  }

  private toYoutubeEmbedUrl(url: string): string {
    try {
      const parsedUrl = new URL(url);

      if (parsedUrl.hostname === 'youtu.be') {
        return `https://www.youtube.com/embed/${parsedUrl.pathname.replace('/', '')}`;
      }

      if (parsedUrl.hostname.includes('youtube.com')) {
        if (parsedUrl.pathname.startsWith('/embed/')) {
          return parsedUrl.toString();
        }

        if (parsedUrl.pathname === '/watch') {
          const videoId = parsedUrl.searchParams.get('v');

          if (videoId) {
            return `https://www.youtube.com/embed/${videoId}`;
          }
        }

        if (parsedUrl.pathname.startsWith('/live/')) {
          return `https://www.youtube.com/embed/${parsedUrl.pathname.split('/')[2]}`;
        }

        if (parsedUrl.pathname.startsWith('/shorts/')) {
          return `https://www.youtube.com/embed/${parsedUrl.pathname.split('/')[2]}`;
        }
      }
    } catch {
      return url;
    }

    return url;
  }

  private slugify(value: string): string {
    const normalizedValue = value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

    return normalizedValue || 'app-modal';
  }
}
