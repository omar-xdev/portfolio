import type {
  BilingualText,
  ContactFormData,
  ContactFormErrors,
  Lang,
  ProjectCategory,
  ProjectItem,
  RouteId,
  RouteState,
} from '../types/portfolio';

export const MIN_MESSAGE_LENGTH = 30;

export function getDirection(lang: Lang): 'ltr' | 'rtl' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

export function t(text: BilingualText, lang: Lang): string {
  return lang === 'ar' ? text.ar : text.en;
}

export function filterProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectCategory,
): ProjectItem[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

const VALID_ROUTES: ReadonlySet<string> = new Set<RouteId>([
  'home',
  'work',
  'services',
  'about',
  'contact',
]);

export function parseRouteFromHash(hash: string): RouteState {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) {
    return { route: 'home' };
  }

  const [pathPart, sectionPart] = cleaned.split('?');
  const segments = pathPart.split('/').filter(Boolean);
  const first = segments[0] ?? 'home';

  if (first === 'work' && segments[1]) {
    return {
      route: 'work',
      projectSlug: segments[1],
      section: sectionPart,
    };
  }

  if (VALID_ROUTES.has(first)) {
    return {
      route: first as RouteId,
      section: sectionPart,
    };
  }

  return { route: 'home' };
}

export function buildHash(route: RouteId, projectSlug?: string, section?: string): string {
  const base =
    route === 'home'
      ? '#/'
      : projectSlug && route === 'work'
        ? `#/work/${projectSlug}`
        : `#/${route}`;

  return section ? `${base}?${section}` : base;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(
  data: ContactFormData,
  lang: Lang,
): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!data.name.trim()) {
    errors.name =
      lang === 'ar' ? 'يرجى إدخال اسمك الكامل.' : 'Please enter your name.';
  }

  if (!data.email.trim()) {
    errors.email =
      lang === 'ar'
        ? 'يرجى إدخال البريد الإلكتروني.'
        : 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(data.email.trim())) {
    errors.email =
      lang === 'ar'
        ? 'صيغة البريد الإلكتروني غير صحيحة.'
        : 'Please enter a valid email address.';
  }

  if (!data.organization.trim()) {
    errors.organization =
      lang === 'ar'
        ? 'يرجى إدخال اسم الجهة أو المشروع.'
        : 'Please enter your organization or project name.';
  }

  if (!data.projectType.trim()) {
    errors.projectType =
      lang === 'ar'
        ? 'يرجى اختيار نوع المشروع.'
        : 'Please select a project type.';
  }

  const messageLen = data.message.trim().length;
  if (messageLen === 0) {
    errors.message =
      lang === 'ar'
        ? 'يرجى كتابة نبذة عن المشروع.'
        : 'Please describe your project.';
  } else if (messageLen < MIN_MESSAGE_LENGTH) {
    errors.message =
      lang === 'ar'
        ? `يرجى كتابة ${MIN_MESSAGE_LENGTH} حرفاً على الأقل لنفهم متطلباتك بوضوح.`
        : `Please write at least ${MIN_MESSAGE_LENGTH} characters so I can understand your scope.`;
  }

  if (!data.consent) {
    errors.consent =
      lang === 'ar'
        ? 'يرجى الموافقة على استخدام بياناتك للرد على رسالتك.'
        : 'Please agree so I can use your details to respond.';
  }

  return errors;
}

export function hasValidationErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}
