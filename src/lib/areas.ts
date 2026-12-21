/**
 * The regions with their own location page. Used for the "Where we work" links
 * on service pages, the footer, and areaServed in structured data. The hrefs
 * must match files in src/content/locations/.
 */
export const areas = [
  {
    label: 'London & the South East',
    href: '/quantity-surveyors-london/',
    schemaType: 'AdministrativeArea',
    schemaName: 'London and South East England',
  },
  {
    label: 'Glasgow',
    href: '/quantity-surveyors-glasgow/',
    schemaType: 'City',
    schemaName: 'Glasgow',
  },
  {
    label: 'Edinburgh',
    href: '/quantity-surveyors-edinburgh/',
    schemaType: 'City',
    schemaName: 'Edinburgh',
  },
  {
    label: 'Scotland & the Highlands',
    href: '/quantity-surveyors-scotland/',
    schemaType: 'AdministrativeArea',
    schemaName: 'Scotland',
  },
] as const
