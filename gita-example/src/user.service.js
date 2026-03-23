/**
 * 用户服务模块
 */

class UserService {
  constructor() {
    this.users = new Map();
    this.nextId = 1;
  }

  /**
   * 创建用户
   */
  async createUser(data) {
    // 验证数据
    if (!data.name || !data.email) {
      throw new Error('姓名和邮箱是必填项');
    }

    // 检查邮箱是否已存在
    const existing = Array.from(this.users.values())
      .find(u => u.email === data.email);
    
    if (existing) {
      throw new Error('邮箱已被使用');
    }

    // 创建用户
    const user = {
      id: this.nextId++,
      name: data.name,
      email: data.email,
      createdAt: new Date().toISOString()
    };

    this.users.set(user.id, user);
    return user;
  }

  /**
   * 获取用户
   */
  async getUser(id) {
    const user = this.users.get(id);
    if (!user) {
      throw new Error('用户不存在');
    }
    return user;
  }

  /**
   * 更新用户
   */
  async updateUser(id, data) {
    const user = await this.getUser(id);
    
    if (data.name) user.name = data.name;
    if (data.email) user.email = data.email;
    user.updatedAt = new Date().toISOString();
    
    this.users.set(id, user);
    return user;
  }

  /**
   * 删除用户
   */
  async deleteUser(id) {
    if (!this.users.has(id)) {
      throw new Error('用户不存在');
    }
    this.users.delete(id);
    return true;
  }

  /**
   * 列出所有用户
   */
  async listUsers() {
    return Array.from(this.users.values());
  }
}

module.exports = UserService;
