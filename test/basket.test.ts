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

test('Réduction de 10% pour le panier total supérieur à 100', () => {
    const basket = new Basket();
    basket.addItem({ name: "Expensive Item", price: 120.0 });
    expect(basket.totalPrice()).toBe(108.0);
});

test('Le panier renvoie un total exact même avec plusieurs articles', () => {
    const basket = new Basket();
    basket.addItem({ name: "Item 1", price: 50.0 });
    basket.addItem({ name: "Item 2", price: 60.0 });
    expect(basket.totalPrice()).toBe(99.0);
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

        if (total > 100) {
            total *= 0.9;
        }
        return total;
    }
}
