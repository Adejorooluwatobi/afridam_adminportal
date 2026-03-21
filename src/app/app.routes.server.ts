import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'page/users/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'page/appointments/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'page/price-plans/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'page/price-plans/:id/edit',
    renderMode: RenderMode.Server
  },
  {
    path: 'page/specialists/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'page/scans/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'page/products/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'page/orders/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'page/categories/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'page/categories/:id/edit',
    renderMode: RenderMode.Server
  },
  {
    path: 'page/vendors/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'page/transactions/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'page/withdrawals/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'page/admins/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'page/admins/:id/edit',
    renderMode: RenderMode.Server
  },
  {
    path: 'page/webhooks/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'page/records/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'page/records/:id/edit',
    renderMode: RenderMode.Server
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
