class MainPage {
    constructor(page) {
        this.page = page;
        this.modelsLink = page.getByRole('link', { name: /модели/i }).first();
        this.pricingLink = page.getByRole('link', { name: /цены/i }).first();
    }

    async open() {
        await this.page.goto('https://gatelama.com/', { waitUntil: 'domcontentloaded' });
    }

    async goToModels() {
        await this.modelsLink.click();
    }
}

module.exports = { MainPage };