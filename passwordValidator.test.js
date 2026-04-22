import { validatePassword } from '../src/passwordValidator.js';

describe('validatePassword', () => {

  it('нормальный пароль проходит', () => {
    const res = validatePassword('Password123');
    expect(res.valid).toBe(true);
  });

  it('слишком короткий пароль', () => {
    const res = validatePassword('Pass1');
    expect(res.valid).toBe(false);
    expect(res.message).toMatch(/8/);
  });

  it('без цифры', () => {
    const res = validatePassword('Password');
    expect(res.valid).toBe(false);
  });

  it('без большой буквы', () => {
    const res = validatePassword('password123');
    expect(res.message).toMatch(/uppercase/);
  });

  it('без маленькой буквы', () => {
    const res = validatePassword('PASSWORD123');
    expect(res.valid).toBe(false);
  });

  it('если несколько ошибок — возвращает первую (длина)', () => {
    const res = validatePassword('P1a');
    expect(res.message).toBe('Password must be at least 8 characters long');
  });

  it('если не строка — ошибка', () => {
    expect(() => validatePassword(123)).toThrow();
    expect(() => validatePassword(null)).toThrow();
    expect(() => validatePassword(undefined)).toThrow();
    expect(() => validatePassword([])).toThrow();
  });

});