import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { skills } from '@/shared/data/profile';

import Specialties from './index';

describe('Specialties', () => {
  it('deve renderizar todos os grupos de habilidades', () => {
    render(<Specialties />);

    skills.forEach((group) => {
      expect(
        screen.getByRole('button', { name: new RegExp(group.title, 'i') }),
      ).toBeInTheDocument();
    });
  });

  it('deve abrir o primeiro grupo por padrão', () => {
    render(<Specialties />);

    expect(screen.getByRole('button', { name: /front-end/i })).toHaveAttribute(
      'aria-expanded',
      'true',
    );

    expect(screen.getByText('React.js')).toBeVisible();
  });

  it('deve abrir outro grupo e fechar o anterior ao clicar', async () => {
    const user = userEvent.setup();

    render(<Specialties />);

    const frontEnd = screen.getByRole('button', { name: /front-end/i });
    const architecture = screen.getByRole('button', { name: /arquitetura/i });

    await user.click(architecture);

    expect(architecture).toHaveAttribute('aria-expanded', 'true');
    expect(frontEnd).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByText('Single-SPA')).toBeVisible();
  });

  it('deve fechar o grupo aberto ao clicar nele novamente', async () => {
    const user = userEvent.setup();

    render(<Specialties />);

    const frontEnd = screen.getByRole('button', { name: /front-end/i });

    await user.click(frontEnd);

    expect(frontEnd).toHaveAttribute('aria-expanded', 'false');
  });
});
