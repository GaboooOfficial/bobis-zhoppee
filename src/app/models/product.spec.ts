import { Product } from './product';

describe('Product', () => {
  it('should allow a MongoDB marketplace product shape', () => {
    const product: Product = {
      _id: '507f1f77bcf86cd799439011',
      name: 'Sample Product',
      price: 100,
      imageUrl: 'Product_01.jpg',
      category: 'Fashion',
      rating: 4.8,
      sold: 120,
      stock: 20,
      discount: 10,
      location: 'Manila',
    };

    expect(product).toBeTruthy();
  });
});
