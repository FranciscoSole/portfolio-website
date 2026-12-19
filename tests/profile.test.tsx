import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { translations } from '../src/i18n/messages';
import { Contact } from '../src/components/profile/Contact';
import { Clock } from '../src/components/profile/Clock';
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
