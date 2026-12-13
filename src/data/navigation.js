/** Order here is the on-page order. `id` must match the section element id. */
export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const SECTION_IDS = ['home', ...NAV_ITEMS.map((item) => item.id)];
