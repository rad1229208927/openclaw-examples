const UserService = require('./user.service');

describe('UserService', () => {
  let service;

  beforeEach(() => {
    service = new UserService();
  });

  describe('createUser', () => {
    it('应该成功创建用户', async () => {
      const user = await service.createUser({
        name: '测试用户',
        email: 'test@example.com'
      });

      expect(user.id).toBe(1);
      expect(user.name).toBe('测试用户');
      expect(user.email).toBe('test@example.com');
      expect(user.createdAt).toBeDefined();
    });

    it('应该拒绝缺少姓名的用户', async () => {
      await expect(
        service.createUser({ email: 'test@example.com' })
      ).rejects.toThrow('姓名和邮箱是必填项');
    });

    it('应该拒绝缺少邮箱的用户', async () => {
      await expect(
        service.createUser({ name: '测试用户' })
      ).rejects.toThrow('姓名和邮箱是必填项');
    });

    it('应该拒绝重复的邮箱', async () => {
      await service.createUser({
        name: '用户 1',
        email: 'duplicate@example.com'
      });

      await expect(
        service.createUser({
          name: '用户 2',
          email: 'duplicate@example.com'
        })
      ).rejects.toThrow('邮箱已被使用');
    });
  });

  describe('getUser', () => {
    it('应该找到已存在的用户', async () => {
      const created = await service.createUser({
        name: '测试',
        email: 'test@example.com'
      });

      const found = await service.getUser(created.id);
      expect(found).toEqual(created);
    });

    it('应该拒绝不存在的用户', async () => {
      await expect(service.getUser(999))
        .rejects.toThrow('用户不存在');
    });
  });

  describe('updateUser', () => {
    it('应该更新用户信息', async () => {
      const user = await service.createUser({
        name: '原名',
        email: 'original@example.com'
      });

      const updated = await service.updateUser(user.id, {
        name: '新名'
      });

      expect(updated.name).toBe('新名');
      expect(updated.email).toBe('original@example.com');
      expect(updated.updatedAt).toBeDefined();
    });
  });

  describe('deleteUser', () => {
    it('应该删除用户', async () => {
      const user = await service.createUser({
        name: '待删除',
        email: 'delete@example.com'
      });

      await service.deleteUser(user.id);
      
      await expect(service.getUser(user.id))
        .rejects.toThrow('用户不存在');
    });
  });
});
