import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'pay/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'dispute/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'escrow-details/:id',
    renderMode: RenderMode.Server
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
