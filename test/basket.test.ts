test("Le panier peut ajouter un article", () => {
    const basket = new Basket();
    const item = { name: "Apple", price: 1.0 };
    basket.addItem(item);
    expect(basket.getItems()).toContain(item);
});

test("Calcul total du panier", () => {
    const basket = new Basket();
    basket.addItem({ name: "Apple", price: 1.0 });
    basket.addItem({ name: "Banana", price: 2.0 });
    expect(basket.totalPrice()).toBe(3.0);
});

class Basket {
    private items: { name: string; price: number }[];

    constructor() {
        this.items = [];
    }

    public addItem(item: { name: string; price: number }): void {
        this.items.push(item);
    }

    public getItems(): { name: string; price: number }[] {
        return this.items;
    }

    public totalPrice(): number {
        let total: number = 0;
        this.items.forEach(item => {
            total += item.price;
        });
        return total;
    }
}
