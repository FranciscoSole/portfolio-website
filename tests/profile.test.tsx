import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { Clock } from '../src/components/profile/Clock';
import { contactFor } from '../src/components/profile/links';
import { SocialLinks } from '../src/components/profile/SocialLinks';

const profile = { name: 'Example', role: 'Developer', intro: 'Example' };

it('offers contact only when a channel is available', () => {
  expect(contactFor(profile)).toBeNull();
  expect(contactFor({ ...profile, email: 'team@example.test' })?.links).toEqual([]);
  const contact = contactFor({ ...profile, linkedinUrl: 'https://example.test/profile' });
  const html = renderToStaticMarkup(<SocialLinks links={contact?.links} />);
  expect(html).toContain('LinkedIn');
  expect(html).not.toContain('GitHub');
});

it('omits the clock for an unknown time zone', () => {
  expect(renderToStaticMarkup(<Clock timeZone="Example/Unknown" />)).toBe('');
});
