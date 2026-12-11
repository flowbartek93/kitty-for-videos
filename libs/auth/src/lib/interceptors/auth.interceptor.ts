import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthStore } from '../store/auth.store';
import { EMPTY } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authStore = inject(AuthStore);
  const token = authStore.currentSession()?.access_token;

  const isApiRequest = req.url.startsWith('http://localhost:3000/api') || req.url.startsWith('/api');

  if (!token || !isApiRequest) {
    return next(req);
  }

  const authorized = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
    },
  });

  console.log(req);
  console.log(next);
  console.log(token);
  return next(authorized);
};
