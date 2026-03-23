/**
 * 示例项目 - 用户管理系统
 * 
 * 这个项目演示如何使用 GitAI 进行日常开发
 */

const UserService = require('./user.service');

class App {
  constructor() {
    this.userService = new UserService();
  }

  async run() {
    console.log('🚀 应用启动');
    
    // 创建用户
    const user = await this.userService.createUser({
      name: '张三',
      email: 'zhangsan@example.com'
    });
    
    console.log('✅ 用户创建成功:', user);
    
    // 获取用户
    const found = await this.userService.getUser(user.id);
    console.log('📖 找到用户:', found);
  }
}

// 启动应用
const app = new App();
app.run().catch(console.error);
