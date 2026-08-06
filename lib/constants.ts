export const DEGREE_LEVELS = [
  { value: 'undergraduate', label: 'Undergraduate (Bachelors)' },
  { value: 'masters', label: 'Masters (Postgraduate)' },
  { value: 'phd', label: 'PhD / Doctorate' },
  { value: 'other', label: 'Other' },
] as const

export const GPA_SCALES = [
  { value: '4.0', label: '4.0 scale' },
  { value: '5.0', label: '5.0 scale' },
  { value: '7.0', label: '7.0 scale' },
  { value: '100', label: 'Percentage (100%)' },
] as const

export const FIELDS_OF_STUDY = [
  'Engineering',
  'Computer Science / IT',
  'Medicine & Health',
  'Business & Finance',
  'Law',
  'Social Sciences',
  'Humanities & Arts',
  'Agriculture & Food Science',
  'Education',
  'Natural Sciences',
  'Environmental Science',
  'Architecture',
  'Communications & Media',
  'Any Field',
] as const

export const AFRICAN_COUNTRIES = [
  { code: 'NG', name: 'Nigeria' },
  { code: 'GH', name: 'Ghana' },
  { code: 'KE', name: 'Kenya' },
  { code: 'ZA', name: 'South Africa' },
  { code: 'ET', name: 'Ethiopia' },
  { code: 'TZ', name: 'Tanzania' },
  { code: 'UG', name: 'Uganda' },
  { code: 'RW', name: 'Rwanda' },
  { code: 'ZW', name: 'Zimbabwe' },
  { code: 'ZM', name: 'Zambia' },
  { code: 'EG', name: 'Egypt' },
  { code: 'MA', name: 'Morocco' },
  { code: 'SN', name: 'Senegal' },
  { code: 'CI', name: 'Côte d’Ivoire' },
  { code: 'CM', name: 'Cameroon' },
  { code: 'AO', name: 'Angola' },
  { code: 'MZ', name: 'Mozambique' },
  { code: 'MW', name: 'Malawi' },
  { code: 'CD', name: 'DR Congo' },
  { code: 'BF', name: 'Burkina Faso' },
  { code: 'ML', name: 'Mali' },
  { code: 'NE', name: 'Niger' },
  { code: 'TD', name: 'Chad' },
  { code: 'BJ', name: 'Benin' },
  { code: 'TG', name: 'Togo' },
  { code: 'GN', name: 'Guinea' },
  { code: 'SL', name: 'Sierra Leone' },
  { code: 'LR', name: 'Liberia' },
  { code: 'GM', name: 'Gambia' },
  { code: 'MR', name: 'Mauritania' },
] as const

export const DESTINATIONS = [
  { code: 'GB', name: 'United Kingdom' },
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
  { code: 'DE', name: 'Germany' },
  { code: 'FR', name: 'France' },
  { code: 'NL', name: 'Netherlands' },
  { code: 'SE', name: 'Sweden' },
  { code: 'NO', name: 'Norway' },
  { code: 'CH', name: 'Switzerland' },
  { code: 'AU', name: 'Australia' },
  { code: 'NZ', name: 'New Zealand' },
  { code: 'JP', name: 'Japan' },
  { code: 'KR', name: 'South Korea' },
  { code: 'CN', name: 'China' },
  { code: 'IN', name: 'India' },
  { code: 'SG', name: 'Singapore' },
  { code: 'AE', name: 'United Arab Emirates' },
  { code: 'SA', name: 'Saudi Arabia' },
  { code: 'NG', name: 'Nigeria' },
  { code: 'ZA', name: 'South Africa' },
  { code: 'GH', name: 'Ghana' },
  { code: 'KE', name: 'Kenya' },
  { code: 'RW', name: 'Rwanda' },
] as const

export const FREE_SAVE_LIMIT = 3

export const REMINDER_WINDOWS = [30, 14, 7, 2] as const
