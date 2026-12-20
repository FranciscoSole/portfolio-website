import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import { translations } from '../src/i18n/messages';
import { Contact } from '../src/components/profile/Contact';
import { Clock } from '../src/components/profile/Clock';
import { ExperienceYears } from '../src/components/profile/ExperienceYears';
import { completedYears, firstJobStart } from '../src/components/profile/experience';
import { profileLinks } from '../src/components/profile/links';
import { SocialLinks } from '../src/components/profile/SocialLinks';

const profile = { name: 'Example', role: 'Developer', intro: 'Example' };

it('offers contact only when a channel is available', () => {
  expect(profileLinks(profile).contact).toBeNull();
  expect(profileLinks({ ...profile, email: 'team@example.test' }).contact?.channels).toEqual([]);
  const { socials } = profileLinks({ ...profile, linkedinUrl: 'https://example.test/profile' });
  const html = renderToStaticMarkup(<SocialLinks links={socials} />);
  expect(html).toContain('LinkedIn');
  expect(html).not.toContain('GitHub');
});

it('omits the clock for an unknown time zone', () => {
  expect(renderToStaticMarkup(<Clock timeZone="Example/Unknown" />)).toBe('');
});

it('finds the earliest job regardless of display order', () => {
  const jobs = ['2022-09-04', '2019-05-12', '2020-11-03'].map((startDate) => ({ startDate }));
  expect(firstJobStart(jobs)).toBe('2019-05-12');
  expect(firstJobStart([])).toBeUndefined();
});

it('counts full years at midnight in the profile time zone', () => {
  const midnight = Date.parse('2024-05-12T03:00:00Z');
  const zone = 'America/Montevideo';
  expect(completedYears('2019-05-12', midnight - 1, zone)).toBe(4);
  expect(completedYears('2019-05-12', midnight, zone)).toBe(5);
  expect(completedYears('2019-06-01', midnight, zone)).toBe(4);
  expect(completedYears('2025-01-01', midnight, zone)).toBe(0);
  expect(completedYears('2019-05-12', midnight - 1, 'Example/Unknown')).toBe(5);
});

it('hides partial years and localizes the experience label', () => {
  const now = vi.spyOn(Date, 'now').mockReturnValue(Date.parse('2025-03-01T00:00:00Z'));
  const render = (since: string, language: keyof typeof translations) =>
    renderToStaticMarkup(<ExperienceYears since={since} copy={translations[language]} />);
  try {
    expect(render('2024-03-02', 'ESP')).toBe('');
    expect(render('2024-03-01', 'ESP')).toContain('+1 año');
    expect(render('2023-03-01', 'ESP')).toContain('+2 años');
    expect(render('2024-03-01', 'ENG')).toContain('1+ year');
    expect(render('2023-03-01', 'ENG')).toContain('2+ years');
  } finally {
    now.mockRestore();
  }
});

it('offers email and LinkedIn in Contact and keeps GitHub in the introduction', () => {
  const { socials, contact } = profileLinks({
    ...profile,
    email: 'team@example.test',
    githubUrl: 'https://example.test/code',
    linkedinUrl: 'https://example.test/profile',
  });
  if (!contact) throw new Error('Expected contact channels');
  const html = renderToStaticMarkup(<Contact name={profile.name} contact={contact} copy={translations.ENG} />);
  expect(html).toContain('mailto:team@example.test');
  expect(html).toContain('LinkedIn');
  expect(html).not.toContain('GitHub');
  expect(socials.map((link) => link.network)).toEqual(['GitHub', 'LinkedIn']);
});

it('keeps GitHub visible without creating an empty contact section', () => {
  const { socials, contact } = profileLinks({ ...profile, githubUrl: 'https://example.test/code' });
  expect(socials).toHaveLength(1);
  expect(contact).toBeNull();
});
