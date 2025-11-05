import { format, parseISO, isToday, isYesterday, isTomorrow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export function formatDate(
  date: Date | string,
  formatStr: string = 'yyyy-MM-dd',
): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatStr);
}

export function formatDateDisplay(date: Date | string): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;

  if (isToday(dateObj)) {
    return 'Hoje';
  }
  if (isYesterday(dateObj)) {
    return 'Ontem';
  }
  if (isTomorrow(dateObj)) {
    return 'Amanhã';
  }

  return format(dateObj, "d 'de' MMMM", { locale: ptBR });
}

export function formatDateFull(date: Date | string): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, "d 'de' MMMM 'de' yyyy", { locale: ptBR });
}

export function toDateString(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

export function parseDate(dateStr: string): Date {
  return parseISO(dateStr);
}

export function getCurrentDate(): string {
  return toDateString(new Date());
}
