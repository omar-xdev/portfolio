import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildHash,
  filterProjectsByCategory,
  getDirection,
  hasValidationErrors,
  parseRouteFromHash,
  t,
  validateContactForm,
} from './portfolio';
import type { ContactFormData, ProjectItem } from '../types/portfolio';

test('getDirection returns ltr for English and rtl for Arabic', () => {
  assert.equal(getDirection('en'), 'ltr');
  assert.equal(getDirection('ar'), 'rtl');
});

test('t resolves localized text accurately', () => {
  const sample = { en: 'Software Engineer', ar: 'مهندس برمجيات' };
  assert.equal(t(sample, 'en'), 'Software Engineer');
  assert.equal(t(sample, 'ar'), 'مهندس برمجيات');
});

test('parseRouteFromHash and buildHash handle top-level routes, project slugs, and sections', () => {
  assert.deepEqual(parseRouteFromHash(''), { route: 'home' });
  assert.deepEqual(parseRouteFromHash('#/contact?contact-form'), {
    route: 'contact',
    section: 'contact-form',
  });
  assert.deepEqual(parseRouteFromHash('#/work/eemaa'), {
    route: 'work',
    projectSlug: 'eemaa',
    section: undefined,
  });
  assert.deepEqual(parseRouteFromHash('#/unknown-route'), { route: 'home' });
  assert.equal(buildHash('work', 'sakan'), '#/work/sakan');
  assert.equal(buildHash('contact', undefined, 'contact-options'), '#/contact?contact-options');
});

test('filterProjectsByCategory filters accurately and preserves all items for "all"', () => {
  const mockProjects = [
    { slug: 'eemaa', category: 'ai' },
    { slug: 'sakan', category: 'fullstack' },
    { slug: 'mari-worker', category: 'mobile' },
    { slug: 'digital-makers', category: 'identity' },
  ] as ProjectItem[];

  assert.equal(filterProjectsByCategory(mockProjects, 'all').length, 4);
  assert.deepEqual(
    filterProjectsByCategory(mockProjects, 'ai').map((p) => p.slug),
    ['eemaa'],
  );
  assert.deepEqual(
    filterProjectsByCategory(mockProjects, 'mobile').map((p) => p.slug),
    ['mari-worker'],
  );
});

test('validateContactForm rejects empty or short submissions in English and Arabic', () => {
  const emptyForm: ContactFormData = {
    name: '',
    email: 'invalid-email',
    organization: '',
    projectType: '',
    message: 'Too short',
    preferredContact: 'email',
    consent: false,
  };

  const enErrors = validateContactForm(emptyForm, 'en');
  assert.equal(hasValidationErrors(enErrors), true);
  assert.ok(enErrors.name);
  assert.ok(enErrors.email);
  assert.ok(enErrors.organization);
  assert.ok(enErrors.projectType);
  assert.ok(enErrors.message);
  assert.ok(enErrors.consent);

  const arErrors = validateContactForm(emptyForm, 'ar');
  assert.equal(hasValidationErrors(arErrors), true);
  assert.match(arErrors.name ?? '', /اسمك/);
  assert.match(arErrors.message ?? '', /30/);
});

test('validateContactForm passes valid inquiry submissions', () => {
  const validForm: ContactFormData = {
    name: 'Omar Al-Sarori',
    email: 'client@example.com',
    organization: 'Digital Solutions',
    projectType: 'mobile-app',
    message: 'We need a cross-platform Flutter application with clean REST API integration.',
    preferredContact: 'whatsapp',
    consent: true,
  };

  const errors = validateContactForm(validForm, 'en');
  assert.equal(hasValidationErrors(errors), false);
});
