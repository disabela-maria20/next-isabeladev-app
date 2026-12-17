import { expect, test } from '@playwright/test';

const pages = [
  { heading: /meu nome é/i, path: '/' },
  { heading: /sobre mim/i, path: '/sobre' },
  { heading: /minhas especialidades/i, path: '/especialidades' },
  { heading: /projetos recentes/i, path: '/projetos' },
  { heading: /leia meu blog/i, path: '/blog' },
  { heading: /fale comigo/i, path: '/contato' },
];

test.describe('Páginas', () => {
  for (const { heading, path } of pages) {
    test(`deve renderizar ${path}`, async ({ page }) => {
      await page.goto(path);

      await expect(
        page.getByRole('heading', { level: 1, name: heading }),
      ).toBeVisible();
    });
  }

  test('o botão da home deve levar ao contato', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: /vamos conversar/i }).click();

    await expect(page).toHaveURL(/\/contato/);
  });

  test('o contato deve exibir telefone e e-mail', async ({ page }) => {
    await page.goto('/contato');

    const main = page.getByRole('main');

    await expect(
      main.getByRole('link', { name: '(11) 95590-5953' }),
    ).toHaveAttribute('href', 'tel:+5511955905953');

    await expect(
      main.getByRole('link', { name: 'dev@isabelamribeiro.com.br' }),
    ).toHaveAttribute('href', 'mailto:dev@isabelamribeiro.com.br');
  });

  test('deve navegar para Especialidades pelo menu', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: 'Abrir menu' }).click();

    await page.getByRole('link', { name: /especialidades/i }).click();

    await expect(page).toHaveURL(/\/especialidades/);
  });
});
