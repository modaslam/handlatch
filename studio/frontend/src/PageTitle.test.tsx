import { fireEvent, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderStudio, setupStudioTests } from './testing/studioTestHarness';

vi.mock('./api/client');
setupStudioTests();

describe('Page title', () => {
  it('names the current page', async () => {
    renderStudio('/agents');
    await waitFor(() => expect(document.title).toBe('Agents · Handlatch'));
    fireEvent.click(screen.getByRole('link', { name: 'Overview' }));
    await waitFor(() => expect(document.title).toBe('Overview · Handlatch'));
  });
});
