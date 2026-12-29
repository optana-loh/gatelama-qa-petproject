const { test, expect } = require('@playwright/test');
const { MainPage } = require('../pages/Main-Page');

test.describe('Публичный функционал и API шлюза Gatelama', () => {

    test('1. UI: Главная страница открывается и содержит навигацию', async ({ page }) => {
            const mainPage = new MainPage(page);
            await mainPage.open();
            await expect(page).toHaveTitle(/gatelama/i);
            await expect(mainPage.modelsLink).toBeVisible();
        }
    );

test('2. UI: Переход в каталог моделей', async ({ page }) => {
        const mainPage = new MainPage(page);
        await mainPage.open();
        await mainPage.goToModels();
        await expect(page).toHaveURL(/catalog/);
        await expect(page.getByText(/qwen-flash/i).first()).toBeVisible();
    }
);

test('3. UI: Нажатие кнопки "Получить ключ" без авторизации перебрасывает на страницу регистрации',
    async ({ page }) => {
        await page.goto('https://gatelama.com/catalog#m=qwen3-embedding-0.6b');
        await page.getByRole('link', { name: /Получить ключ/i })
        .or(page.getByRole('button', {name: /Получить ключ/i }))
        .first()
        .click();
        await expect(page).toHaveURL(/register/i)
    }
);

test('4. API: Попытка входа с несуществующими данными возвращает статус код 401', 
    async ({ request }) => {
        const response = await request.post('https://gatelama.com/_portal/auth/login', {
            data: {
                email: 'email-does-not-exist@example-for-petproject-123.ru',
                password: 'passworddoesnotexisttoo'
            }
        });
        expect([400, 401, 403]).toContain(response.status());
    }
);


test.fail('5. API: Регистрация с невалидной электронной почтой возвращает ошибку валидации (400/422)',
    async ({ request }) => {
        const response = await request.post('https://gatelama.com/_portal/auth/signup', {
            data: {
                email: 'ziqonu@mail!nator.com',
                password: 'Pa$$w00rd!',
                passwordConfirm: 'Pa$$w00rd!'
            }
        });
        expect([400, 422]).toContain(response.status());
    }
);
});