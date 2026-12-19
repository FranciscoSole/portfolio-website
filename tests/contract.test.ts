import { describe, expect, it, vi, afterEach } from 'vitest';
import { languages, portfolio } from '../src/api/contract';
import { getPortfolio } from '../src/api/client';
import { period } from '../src/i18n';

const empty = { jobs: [], studies: [], certifications: [] };
const job = { id: 42, companyName: 'Example', position: 'Engineer', startDate: '2024-02-01', endDate: null };

describe('portfolio response', () => {
  it('accepts supported active languages and rejects an unusable list', () => {
    expect(
      languages.parse({
        items: [
          { code: 'ESP', language: 'Español' },
          { code: 'DEU', language: 'Deutsch' },
        ],
      }),
    ).toHaveLength(1);
    expect(languages.safeParse({ items: [] }).success).toBe(false);
  });

  it('keeps each highlighted item and its order without depending on text or ids', () => {
    const highlights = [
      { id: 9, featured: true, itemInformation: 'Impact' },
      { id: 1, featured: true, itemInformation: 'Ownership' },
      { id: 7, featured: false, itemInformation: 'Other responsibilities' },
    ];
    const result = portfolio.parse({ ...empty, jobs: [{ ...job, highlights }] });
    expect(result.jobs[0].highlights).toEqual(highlights);
  });

  it('accepts legacy v1 responses without listing projects', () => {
    const technology = { technology: 'Example', category: 'Example group' };
    const legacy = portfolio.parse({
      ...empty,
      jobs: [job],
      projects: [{ project: 'Example', technologies: [technology] }],
    });
    expect(legacy.technologies).toEqual([technology]);
    expect(legacy).not.toHaveProperty('projects');
  });

  it('honors an explicit empty stack and handles null end dates', () => {
    const result = portfolio.parse({
      ...empty,
      jobs: [{ ...job, technologies: [{ technology: 'A', category: 'B' }] }],
      technologies: [],
    });
    expect(result.technologies).toEqual([]);
    expect(period(job.startDate, job.endDate, 'ENG')).toBe('Feb 2024 — Present');
    expect(period(null, null, 'ESP')).toBe('');
  });

  it('rejects invalid dates, malformed payloads, unsafe URLs and out of range progress', () => {
    expect(portfolio.safeParse({ error: 'Unavailable' }).success).toBe(false);
    expect(portfolio.safeParse({ ...empty, jobs: [{ ...job, startDate: '2025-02-30' }] }).success).toBe(false);
    const profile = { name: 'Example', role: 'Engineer', intro: 'Example' };
    for (const resumeUrl of ['javascript:bad', '//invalid.test', '/\\invalid.test']) {
      expect(portfolio.safeParse({ ...empty, profile: { ...profile, resumeUrl } }).success).toBe(false);
    }
    const study = { title: 'A', organizationName: 'B', startDate: null, endDate: null, progress: 101 };
    expect(portfolio.safeParse({ ...empty, studies: [study] }).success).toBe(false);
  });
});

describe('HTTP client', () => {
  afterEach(() => vi.unstubAllGlobals());
  it('passes the selected language and aborts a stale request', async () => {
    vi.stubGlobal('window', { location: { origin: 'https://example.test' } });
    const request = vi.fn(async (_url: URL, _options: RequestInit) => Response.json(empty));
    vi.stubGlobal('fetch', request);
    const controller = new AbortController();
    await getPortfolio('ENG', controller.signal);
    const [url, options] = request.mock.calls[0];
    expect(url.searchParams.get('lang')).toBe('ENG');
    controller.abort();
    expect(options.signal?.aborted).toBe(true);
  });

  it('surfaces errors instead of inventing fallback content', async () => {
    vi.stubGlobal('window', { location: { origin: 'https://example.test' } });
    vi.stubGlobal('fetch', async () => new Response(null, { status: 503 }));
    await expect(getPortfolio('ESP', new AbortController().signal)).rejects.toThrow(/503/);
  });
});
