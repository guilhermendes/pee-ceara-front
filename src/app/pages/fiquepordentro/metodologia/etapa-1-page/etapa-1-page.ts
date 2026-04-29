import { Component } from '@angular/core';
import { Breadcrumb } from '../../../../components/breadcrumb/breadcrumb';
import {
  ETAPA_1_BREADCRUMB,
  ETAPA_1_MODAL_CONTENT,
  ETAPA_1_RESULTADO_CARDS,
  type ModalContent,
  type ModalId,
} from './etapa-1-page.data';
import { Etapa1ResultadoModal } from './etapa-1-resultado-modal';
import { PageHero } from '../../../../components/page-hero/page-hero';

@Component({
  selector: 'app-etapa-1-page',
  standalone: true,
  imports: [Breadcrumb, Etapa1ResultadoModal, PageHero],
  templateUrl: './etapa-1-page.html',
  styleUrl: './etapa-1-page.scss',
})
export class Etapa1Page {
  readonly breadcrumbData = ETAPA_1_BREADCRUMB;
  readonly resultadoCards = ETAPA_1_RESULTADO_CARDS;

  activeModalId: ModalId | null = null;

  get activeModal(): ModalContent | null {
    return this.activeModalId ? ETAPA_1_MODAL_CONTENT[this.activeModalId] : null;
  }

  openModal(modalId: ModalId): void {
    this.activeModalId = modalId;
  }

  closeModal(): void {
    this.activeModalId = null;
  }
}
