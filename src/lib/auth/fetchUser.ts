// src/lib/auth/fetchUser.ts
export async function fetchUser() {
  const res = await fetch('/api/auth/silent-refresh', {
    credentials: 'include',
  });

  if (!res.ok) {
    throw new Error('توکن معتبر نیست یا منقضی شده');
  }

  return await res.json();
}
