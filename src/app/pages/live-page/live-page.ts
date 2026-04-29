import { Component } from '@angular/core';
import { Breadcrumb } from '../../components/breadcrumb/breadcrumb';
import { PageHero } from '../../components/page-hero/page-hero';
import { AppModalComponent, type ModalYoutubeContent } from '../../components/modal/modal';
import { Card } from '../../components/card/card';

type VideoCard = {
  title: string;
  description: string;
  image: string;
  videoUrl: string;
};

@Component({
  selector: 'app-live-page',
  standalone: true,
  imports: [Breadcrumb, PageHero, Card, AppModalComponent],
  templateUrl: './live-page.html',
  styleUrl: './live-page.scss',
})
export class LivePage {
  breadcrumbData = [{ label: 'Início', link: '/' }, { label: 'Lives' }];

  readonly videoCards: readonly VideoCard[] = [
    {
      title: 'Planejando a Educação para a próxima década',
      description: 'Plano Estadual de Educação - PEE 2025-2035',
      image: 'live.jpg',
      videoUrl: 'https://www.youtube.com/live/2HxGbtWJSCw',
    },
  ];

  activeVideo: VideoCard | null = null;

  get activeModalContent(): ModalYoutubeContent | null {
    if (!this.activeVideo) return null;

    return {
      kind: 'youtube',
      title: this.activeVideo.title,
      description: this.activeVideo.description,
      url: this.activeVideo.videoUrl,
      size: 'wide',
    };
  }

  openVideo(video: VideoCard): void {
    this.activeVideo = video;
  }

  closeVideo(): void {
    this.activeVideo = null;
  }
}
