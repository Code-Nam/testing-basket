describe("Tests ajout d'articles", () => {
    let basket: Basket;

    beforeEach(() => {
      basket = new Basket();
    });

    it("ajoute un article au panier", () => {
    const item = { name: "Apple", price: 1.0 };
    basket.addItem(item);
    expect(basket.getItems()).toContain(item);
    });
});

describe('Tests calcul du prix total', () => {
    let basket: Basket;

    beforeEach(() => {
      basket = new Basket();
    });

    it('Calcule total du panier sans réduction', () => {
    basket.addItem({ name: "Apple", price: 1.0 });
    basket.addItem({ name: "Banana", price: 2.0 });
      expect(basket.totalPrice()).toBe(3.0);
    });

    it('Calcule total du panier avec réduction', () => {
    basket.addItem({ name: "Expensive Item", price: 120.0 });
      expect(basket.totalPrice()).toBe(108.0);
    });

    it('Calcule total exact avec plusieurs articles', () => {
    basket.addItem({ name: "Item 1", price: 50.0 });
    basket.addItem({ name: "Item 2", price: 60.0 });
      expect(basket.totalPrice()).toBe(99.0);
    });
});

type Item = {
    name: string;
    price: number;
}

class Basket {
    private items: Item[];

    constructor() {
        this.items = [];
    }

    public addItem(item: Item): void {
        this.items.push(item);
    }

    public getItems(): Item[] {
        return this.items;
    }

    public totalPrice(): number {
        let total: number = 0;
        this.items.forEach((item) => {
            total += item.price;
        });

        if (total > 100) {
            total *= 0.9;
        }
        return total;
    }
}
