export type DateFormat = 'DD/MM/YYYY' | 'MM/DD/YYYY' | 'YYYY-MM-DD' | 'auto';
export type TimeFormat = '12h' | '24h' | 'auto';

interface TimestampOptions {
  dateFormat?: DateFormat;
  timeFormat?: TimeFormat;
  locale?: string;
}

/**
 * Gets the user's preferred date format based on their locale
 * Uses the device's locale or falls back to a reasonable default
 * @param locale - Optional locale string, defaults to device locale
 * @returns The preferred date format
 */
function getPreferredDateFormat(locale?: string): DateFormat {
  try {
    // Try to get the user's locale from Intl
    const userLocale =
      locale || Intl.DateTimeFormat().resolvedOptions().locale || 'en-US';

    // US and Canada typically use MM/DD/YYYY
    if (userLocale.startsWith('en-US') || userLocale.startsWith('en-CA')) {
      return 'MM/DD/YYYY';
    }

    // Most other countries use DD/MM/YYYY
    return 'DD/MM/YYYY';
  } catch {
    // Fallback to DD/MM/YYYY if locale detection fails
    return 'DD/MM/YYYY';
  }
}

/**
 * Gets the user's preferred time format based on their locale
 * Uses actual device formatting behavior with locale fallback
 * @param locale - Optional locale string, defaults to device locale
 * @returns The preferred time format
 */
function getPreferredTimeFormat(locale?: string): TimeFormat {
  try {
    const userLocale =
      locale || Intl.DateTimeFormat().resolvedOptions().locale || 'en-US';

    // First, try to detect actual formatting behavior
    const testDate = new Date('2024-01-01T13:00:00');
    const formatted = testDate.toLocaleTimeString(userLocale);

    // If we can detect AM/PM in formatted time, use 12h
    if (/AM|PM|am|pm/i.test(formatted)) {
      return '12h';
    }

    // Fallback to locale-based logic
    if (userLocale.startsWith('en-US')) {
      return '12h';
    }

    // Most other countries use 24-hour format
    return '24h';
  } catch {
    // Fallback to 24h format
    return '24h';
  }
}

/**
 * Formats a date according to the specified format
 * @param dateObj - Date object to format
 * @param format - Desired date format
 * @returns Formatted date string
 */
function formatDate(dateObj: Date, format: DateFormat): string {
  const day = dateObj.getDate().toString().padStart(2, '0');
  const month = (dateObj.getMonth() + 1).toString().padStart(2, '0');
  const year = dateObj.getFullYear().toString();

  switch (format) {
    case 'DD/MM/YYYY':
      return `${day}/${month}/${year}`;
    case 'MM/DD/YYYY':
      return `${month}/${day}/${year}`;
    case 'YYYY-MM-DD':
      return `${year}-${month}-${day}`;
    default:
      return `${year}-${month}-${day}`;
  }
}

/**
 * Formats time according to the specified format
 * @param dateObj - Date object to format
 * @param format - Desired time format
 * @param locale - Optional locale for 12h formatting
 * @returns Formatted time string
 */
function formatTime(
  dateObj: Date,
  format: TimeFormat,
  locale?: string
): string {
  if (format === '12h') {
    try {
      const userLocale =
        locale || Intl.DateTimeFormat().resolvedOptions().locale || 'en-US';
      return dateObj.toLocaleTimeString(userLocale, {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
    } catch {
      // Fallback to manual 12h formatting
      let hours = dateObj.getHours();
      const minutes = dateObj.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // 0 should be 12
      return `${hours}:${minutes} ${ampm}`;
    }
  } else {
    // 24h format
    const hours = dateObj.getHours().toString().padStart(2, '0');
    const minutes = dateObj.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  }
}

/**
 * Converts a timestamp string into an object with separated date and time values
 * Respects user's device locale preferences by default
 * @param timestamp - ISO string timestamp or any valid date string
 * @param options - Configuration options for date and time formatting
 * @returns Object containing date and time as separate strings
 */
export function parseTimestamp(
  timestamp: string,
  options: TimestampOptions = {}
): { date: string; time: string } {
  const dateObj = new Date(timestamp);

  // Check if the date is valid
  if (isNaN(dateObj.getTime())) {
    throw new Error('Invalid timestamp provided');
  }

  // Determine formats
  const dateFormat =
    options.dateFormat === 'auto' || !options.dateFormat
      ? getPreferredDateFormat(options.locale)
      : options.dateFormat;

  const timeFormat =
    options.timeFormat === 'auto' || !options.timeFormat
      ? getPreferredTimeFormat(options.locale)
      : options.timeFormat;

  const date = formatDate(dateObj, dateFormat);
  const time = formatTime(dateObj, timeFormat, options.locale);

  return {
    date,
    time,
  };
}

/**
 * Alternative function that returns more detailed time components
 * @param timestamp - ISO string timestamp or any valid date string
 * @param options - Configuration options for date and time formatting
 * @returns Object containing detailed date and time components
 */
export function parseTimestampDetailed(
  timestamp: string,
  options: TimestampOptions = {}
): {
  date: string;
  time: string;
  year: number;
  month: number;
  day: number;
  hours: number;
  minutes: number;
  seconds: number;
  formattedDate: string;
  formattedTime: string;
} {
  const dateObj = new Date(timestamp);

  // Check if the date is valid
  if (isNaN(dateObj.getTime())) {
    throw new Error('Invalid timestamp provided');
  }

  // Get formatted versions
  const { date: formattedDate, time: formattedTime } = parseTimestamp(
    timestamp,
    options
  );

  // ISO format for consistency
  const date = dateObj.toISOString().split('T')[0];
  const time = dateObj.toTimeString().split(' ')[0].substring(0, 5);

  return {
    date,
    time,
    year: dateObj.getFullYear(),
    month: dateObj.getMonth() + 1, // Adding 1 because getMonth() returns 0-11
    day: dateObj.getDate(),
    hours: dateObj.getHours(),
    minutes: dateObj.getMinutes(),
    seconds: dateObj.getSeconds(),
    formattedDate,
    formattedTime,
  };
}
