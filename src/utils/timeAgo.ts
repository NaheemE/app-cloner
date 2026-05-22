import i18n from 'i18next';

export function timeAgo(dateString: string | Date): string {
  const date = new Date(dateString);
  const now = new Date();
  const secondsAgo = Math.ceil((now.getTime() - date.getTime()) / 1000);

  if (secondsAgo <= 0) return i18n.t('JUST_NOW');
  if (secondsAgo < 60) return i18n.t('SECONDS_AGO', { count: secondsAgo });

  const minutesAgo = Math.floor(secondsAgo / 60);
  if (minutesAgo < 60) return i18n.t('MINUTES_AGO', { count: minutesAgo });

  const hoursAgo = Math.floor(minutesAgo / 60);
  if (hoursAgo < 24) return i18n.t('HOURS_AGO', { count: hoursAgo });

  const daysAgo = Math.floor(hoursAgo / 24);
  if (daysAgo < 30) return i18n.t('DAYS_AGO', { count: daysAgo });

  const monthsAgo = Math.floor(daysAgo / 30);
  if (monthsAgo < 12) return i18n.t('MONTHS_AGO', { count: monthsAgo });

  const yearsAgo = Math.floor(monthsAgo / 12);
  return i18n.t('YEARS_AGO', { count: yearsAgo });
}
