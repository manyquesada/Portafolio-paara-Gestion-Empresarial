import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;

  // Only protect /admin/dashboard (login and logout are public)
  if (pathname.startsWith('/admin/dashboard')) {
    const cookies = context.request.headers.get('cookie') || '';
    const isAuthenticated = cookies.includes('admin_session=authenticated');

    if (!isAuthenticated) {
      return new Response(null, {
        status: 302,
        headers: { Location: '/admin' },
      });
    }
  }

  return next();
});
