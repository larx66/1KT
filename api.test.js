import { fetchUserData } from '../src/api.js';

describe('fetchUserData', () => {

  it('возвращает пользователя если id норм', async () => {
    const user = await fetchUserData(1);
    expect(user.name).toBe('John Doe');
  });

  it('ошибка если id = 0', async () => {
    try {
      await fetchUserData(0);
    } catch (e) {
      expect(e.message).toBe('Invalid user ID');
    }
  });

  it('разные id → разные пользователи', async () => {
    const u1 = await fetchUserData(1);
    const u2 = await fetchUserData(2);

    expect(u1.id).not.toBe(u2.id);
  });

});