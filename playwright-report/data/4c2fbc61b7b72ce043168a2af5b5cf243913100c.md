# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: gatelama.spec.js >> Публичный функционал и API шлюза Gatelama >> 5. API: Регистрация с невалидной электронной почтой возвращает ошибку валидации (400/422)
- Location: tests\gatelama.spec.js:47:6

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected value: 403
Received array: [400, 422]
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | const { MainPage } = require('../pages/Main-Page');
  3  | 
  4  | test.describe('Публичный функционал и API шлюза Gatelama', () => {
  5  | 
  6  |     test('1. UI: Главная страница открывается и содержит навигацию', async ({ page }) => {
  7  |             const mainPage = new MainPage(page);
  8  |             await mainPage.open();
  9  |             await expect(page).toHaveTitle(/gatelama/i);
  10 |             await expect(mainPage.modelsLink).toBeVisible();
  11 |         }
  12 |     );
  13 | 
  14 | test('2. UI: Переход в каталог моделей', async ({ page }) => {
  15 |         const mainPage = new MainPage(page);
  16 |         await mainPage.open();
  17 |         await mainPage.goToModels();
  18 |         await expect(page).toHaveURL(/catalog/);
  19 |         await expect(page.getByText(/qwen-flash/i).first()).toBeVisible();
  20 |     }
  21 | );
  22 | 
  23 | test('3. UI: Нажатие кнопки "Получить ключ" без авторизации перебрасывает на страницу регистрации',
  24 |     async ({ page }) => {
  25 |         await page.goto('https://gatelama.com/catalog#m=qwen3-embedding-0.6b');
  26 |         await page.getByRole('link', { name: /Получить ключ/i })
  27 |         .or(page.getByRole('button', {name: /Получить ключ/i }))
  28 |         .first()
  29 |         .click();
  30 |         await expect(page).toHaveURL(/register/i)
  31 |     }
  32 | );
  33 | 
  34 | test('4. API: Попытка входа с несуществующими данными возвращает статус код 401', 
  35 |     async ({ request }) => {
  36 |         const response = await request.post('https://gatelama.com/_portal/auth/login', {
  37 |             data: {
  38 |                 email: 'email-does-not-exist@example-for-petproject-123.ru',
  39 |                 password: 'passworddoesnotexisttoo'
  40 |             }
  41 |         });
  42 |         expect([400, 401, 403]).toContain(response.status());
  43 |     }
  44 | );
  45 | 
  46 | 
  47 | test.fail('5. API: Регистрация с невалидной электронной почтой возвращает ошибку валидации (400/422)',
  48 |     async ({ request }) => {
  49 |         const response = await request.post('https://gatelama.com/_portal/auth/signup', {
  50 |             data: {
  51 |                 email: 'ziqonu@mail!nator.com',
  52 |                 password: 'Pa$$w00rd!',
  53 |                 passwordConfirm: 'Pa$$w00rd!'
  54 |             }
  55 |         });
> 56 |         expect([400, 422]).toContain(response.status());
     |                            ^ Error: expect(received).toContain(expected) // indexOf
  57 |     }
  58 | );
  59 | });
```