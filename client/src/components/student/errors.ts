export function getErrorMessage(error: unknown): string {
  if (error instanceof TypeError) return 'تعذر الاتصال بالسيرفر. تأكد إنه شغال وحاول تاني.';
  if (error instanceof SyntaxError) return 'رد السيرفر غير مفهوم. حاول تاني.';
  if (!(error instanceof Error)) return 'حصل خطأ غير متوقع.';

  const status = Number(/^Request failed: (\d{3})$/.exec(error.message)?.[1]);
  if (status === 400) return 'البيانات غير صحيحة، راجعها وحاول تاني.';
  if (status === 401) return 'انتهت الجلسة، سجّل الدخول من جديد.';
  if (status >= 500) return 'في مشكلة في السيرفر، حاول بعد شوية.';
  return status ? 'تعذر تنفيذ الطلب، حاول تاني.' : error.message;
}
