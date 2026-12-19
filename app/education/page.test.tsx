import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import EducationPage from './page';

describe('EducationPage', () => {
  it('renders Purdue header with graduation metadata separated from Campus Life and Purdue Hackers', () => {
    render(<EducationPage />);

    expect(screen.getByText('INDEX / 03')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Education' })).toBeInTheDocument();
    expect(
      screen.getByText(/Purdue University — B\.S\. in Computer Science/i)
    ).toBeInTheDocument();

    const graduationMeta = screen.getByText(/CLASS OF MAY 2020 · WEST LAFAYETTE, IN/i);
    expect(graduationMeta).toBeInTheDocument();
    expect(graduationMeta).not.toHaveTextContent(/Purdue Hackers/i);

    expect(screen.getByText(/Campus Life/i)).toBeInTheDocument();
    const purdueHackersLink = screen.getByRole('link', { name: 'Purdue Hackers' });
    expect(purdueHackersLink).toHaveAttribute('href', 'https://purduehackers.com');
    expect(screen.getByText(/IEEE/i)).toBeInTheDocument();
    expect(screen.getByText(/Mackey Arena/i)).toBeInTheDocument();
  });

  it('expands Computer Science coursework by default and reveals Math & Electives on toggle', () => {
    render(<EducationPage />);

    expect(screen.getByText('CS 18000')).toBeInTheDocument();
    expect(screen.queryByText('MA 26500')).not.toBeInTheDocument();

    const otherTrigger = screen.getByRole('button', {
      name: /Mathematics, Science & Electives/i,
    });
    fireEvent.click(otherTrigger);

    expect(screen.getByText('MA 26500')).toBeInTheDocument();
    expect(screen.getByText('Linear Algebra')).toBeInTheDocument();
  });
});
