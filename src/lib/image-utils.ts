export const fallbackImage =
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1400&auto=format&fit=crop';

export function getImageFallback(value: string): string {
  return value.trim() || fallbackImage;
}
