import { processOrder } from '../src/orderService.js';
import sendEmail from '../src/emailService.js';

jest.mock('../src/emailService.js', () => ({
  __esModule: true,
  default: jest.fn(),
}));

describe('processOrder', () => {

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('должен вызвать sendEmail', () => {
    const order = { id: 5, total: 200 };
    const email = 'test@mail.com';

    const result = processOrder(order, email);

    expect(sendEmail).toHaveBeenCalledTimes(1);
    expect(sendEmail).toHaveBeenCalledWith(
      email,
      'Order Confirmation',
      'Order 5 confirmed. Total: $200'
    );

    expect(result.success).toBe(true);
  });

  it('если сумма <= 0 — ошибка и письмо не отправляется', () => {
    const order = { id: 1, total: 0 };

    expect(() => processOrder(order, 'a@mail.com')).toThrow();

    expect(sendEmail).not.toHaveBeenCalled();
  });

});