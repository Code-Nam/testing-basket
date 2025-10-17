test('Le panier peut ajouter un article', () => {
  const basket = new Basket();
  const item = { name: 'Apple', price: 1.0 };
  basket.addItem(item);
  expect(basket.getItems()).toContain(item);
});

class Basket {
  private items: { name: string; price: number }[];

  constructor() {
    this.items = [];
  }

  public addItem(item: { name: string; price: number }) {
    this.items.push(item);
  }

  public getItems() {
    return this.items;
  }
}