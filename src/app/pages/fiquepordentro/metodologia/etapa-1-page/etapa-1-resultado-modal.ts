import { Component, computed, input, output } from '@angular/core';
import { AppModalComponent, type ModalCustomContent } from '../../../../components/modal/modal';
import type {
  GroupedTableModalContent,
  ListModalContent,
  ModalContent,
  SimpleTableModalContent,
} from './etapa-1-page.data';

@Component({
  selector: 'app-etapa-1-resultado-modal',
  standalone: true,
  imports: [AppModalComponent],
  templateUrl: './etapa-1-resultado-modal.html',
})
export class Etapa1ResultadoModal {
  readonly modal = input.required<ModalContent>();
  readonly closeRequested = output<void>();
  readonly isVisible = true;

  readonly shell = computed<ModalCustomContent>(() => ({
    kind: 'custom',
    title: this.modal().titulo,
    description: this.modal().descricao,
    size: 'wide',
  }));

  get listModal(): ListModalContent | null {
    const modal = this.modal();
    return modal.type === 'list' ? modal : null;
  }

  get groupedTableModal(): GroupedTableModalContent | null {
    const modal = this.modal();
    return modal.type === 'grouped-table' ? modal : null;
  }

  get simpleTableModal(): SimpleTableModalContent | null {
    const modal = this.modal();
    return modal.type === 'simple-table' ? modal : null;
  }

  close(): void {
    this.closeRequested.emit();
  }
}
