import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import WorkPage from './page';

function activateTab(name: RegExp) {
  const tab = screen.getByRole('tab', { name });
  fireEvent.mouseDown(tab, { button: 0 });
  fireEvent.click(tab);
}

describe('WorkPage', () => {
  it('renders heading, all four employers with confirmed locations, 8-engineer bullet, and award recognition', () => {
    render(<WorkPage />);

    expect(screen.getByText('INDEX / 02')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Work Experience' })).toBeInTheDocument();

    expect(screen.getByRole('heading', { level: 2, name: 'CarGurus' })).toBeInTheDocument();
    expect(screen.getByText('Boston, MA')).toBeInTheDocument();

    expect(screen.getByRole('heading', { level: 2, name: 'Cerner Corporation' })).toBeInTheDocument();
    expect(screen.getByText('Kansas City, MO')).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { level: 2, name: 'Indiana Health Information Exchange' })
    ).toBeInTheDocument();
    expect(screen.getByText('Indianapolis, IN')).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { level: 2, name: 'Johnson & Johnson Vision Care' })
    ).toBeInTheDocument();
    expect(screen.getByText('Jacksonville, FL')).toBeInTheDocument();

    expect(
      screen.getByText(
        /Leading a full stack team of 8 engineers consisting of engineers from Principal\/Staff level to Entry level/i
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Pioneered the development of the first Dealer facing Agentic application for performance metrics at CarGurus\./i
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Led the development of dealer facing email modernization through adoption of AWS SES and React Email/i
      )
    ).toBeInTheDocument();
    expect(screen.getByText('Recognition')).toBeInTheDocument();
    expect(screen.getByText('CarGurus "We are collaborative" Award')).toBeInTheDocument();
  });

  it('filters companies cleanly across ALL, CARGURUS, and INTERNSHIPS tabs', () => {
    render(<WorkPage />);

    activateTab(/^CARGURUS$/i);
    expect(screen.getByRole('heading', { level: 2, name: 'CarGurus' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 2, name: 'Cerner Corporation' })).not.toBeInTheDocument();

    activateTab(/^INTERNSHIPS$/i);
    expect(screen.queryByRole('heading', { level: 2, name: 'CarGurus' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Cerner Corporation' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Indiana Health Information Exchange' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Johnson & Johnson Vision Care' })
    ).toBeInTheDocument();

    activateTab(/^ALL$/i);
    expect(screen.getByRole('heading', { level: 2, name: 'CarGurus' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Cerner Corporation' })).toBeInTheDocument();
  });

  it('renders valid HTML timeline lists with only li elements as direct children of ol', () => {
    const { container } = render(<WorkPage />);
    const lists = container.querySelectorAll('ol');
    expect(lists.length).toBeGreaterThan(0);

    lists.forEach((list) => {
      const childTags = Array.from(list.children).map((el) => el.tagName);
      expect(childTags.every((tag) => tag === 'LI')).toBe(true);
    });
  });
});
