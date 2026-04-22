import { calculateDiscount } from '../src/discount.js';

describe('calculateDiscount', () => {

  it('должен считать 10% от 1000', () => {
    const res = calculateDiscount(1000, 10);
    expect(res).toBe(900);
  });

  it('если 0% — цена не меняется', () => {
    expect(calculateDiscount(750, 0)).toBe(750);
  });

  it('если 100% — будет 0', () => {
    expect(calculateDiscount(750, 100)).toBe(0);
  });

  it('ошибка если процент отрицательный', () => {
    expect(() => calculateDiscount(100, -1)).toThrow();
  });

  it('ошибка если процент больше 100', () => {
    expect(() => calculateDiscount(100, 101)).toThrow('Invalid percent');
  });

  it('работает с дробной ценой', () => {
    const result = calculateDiscount(99.99, 10);
    expect(result).toBeCloseTo(89.99);
  });

});