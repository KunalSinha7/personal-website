import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Footer } from './footer';

describe('Footer', () => {
  it('renders the copyright text with the current year', () => {
    render(<Footer />);
    const currentYear = new Date().getFullYear();
    expect(screen.getByText(new RegExp(`©\\s*${currentYear}\\s*Kunal Sinha`))).toBeInTheDocument();
  });

  it('renders accessible icon links with expected destinations', () => {
    render(<Footer />);

    const githubLink = screen.getByRole('link', { name: 'GitHub' });
    const linkedinLink = screen.getByRole('link', { name: 'LinkedIn' });
    const twitterLink = screen.getByRole('link', { name: 'Twitter' });
    const resumeLink = screen.getByRole('link', { name: 'Resume' });

    expect(githubLink).toHaveAttribute('href', 'https://github.com/KunalSinha7/');
    expect(linkedinLink).toHaveAttribute('href', 'https://www.linkedin.com/in/kunalsinha98/');
    expect(twitterLink).toHaveAttribute('href', 'https://twitter.com/sinhaRMA');
    expect(resumeLink).toHaveAttribute(
      'href',
      'https://drive.google.com/open?id=1Ug2UJG2EeNNkOuP84khJy2Krdp5IG_hv'
    );
    expect(githubLink.querySelector('svg')).toBeInTheDocument();
    expect(resumeLink.querySelector('svg')).toBeInTheDocument();
  });
});
