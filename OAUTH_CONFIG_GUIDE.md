# 百度网盘 OAuth 配置指南

## 问题原因

当前报错 `redirect_uri_mismatch` 是因为：
- 代码中配置的回调地址：`http://localhost:3000/baidu/callback`
- 百度开放平台注册的回调地址需要与代码完全一致

## 解决步骤

### 步骤 1: 访问百度开放平台

1. 打开 [百度开放平台控制台](https://pan.baidu.com/union/console/applist)
2. 找到你的应用（APP_ID: 121587176）

### 步骤 2: 添加授权回调地址

在应用管理页面中：

1. 找到 "授权回调地址" 或 "Redirect URI" 设置
2. 添加以下回调地址：
   ```
   http://localhost:3000/baidu/callback
   http://localhost:3002/baidu/callback
   ```
   （添加多个端口，避免端口冲突）

3. 保存配置

### 步骤 3: 根据实际端口调整配置

根据你的开发服务器运行的端口，更新 `.env.local`:

**如果服务器运行在 3000 端口**:
```env
BAIDU_REDIRECT_URI=http://localhost:3000/baidu/callback
```

**如果服务器运行在 3002 端口**:
```env
BAIDU_REDIRECT_URI=http://localhost:3002/baidu/callback
```

### 步骤 4: 重启开发服务器

修改 `.env.local` 后需要重启服务器：

```bash
# 停止当前服务器 (Ctrl+C)
# 然后重新启动
npm run dev
```

### 步骤 5: 重新测试

1. 刷新浏览器页面
2. 点击 "连接百度网盘"
3. 应该能正常跳转到授权页面

## 当前项目架构说明

### 不需要单独的后端！

项目使用 **Next.js API Routes**，这是 Next.js 内置的后端功能：

```
前端页面:
- http://localhost:3002/          (播放器页面)

后端 API:
- http://localhost:3002/baidu/auth           (百度授权)
- http://localhost:3002/baidu/callback       (OAuth 回调)
- http://localhost:3002/api/baidu/files      (获取文件列表)
```

所有这些都运行在同一个 Next.js 服务器上，无需单独启动后端。

## 路由说明

### 现有路由

1. **认证路由**: `/baidu/auth` 或 `/api/baidu/auth`
   - 重定向到百度授权页面

2. **回调路由**: `/baidu/callback` 或 `/api/baidu/callback`
   - 处理 OAuth 回调
   - 获取 access_token
   - 重定向回首页

3. **文件列表**: `/api/baidu/files`
   - 获取百度网盘音频文件
   - 需要 access_token 参数

### 为什么有两套路由？

- `/baidu/*` - 兼容 pan 项目的原有配置
- `/api/baidu/*` - 标准的 Next.js API 路由

两套路由功能完全相同，你可以使用任意一套。

## 常见问题

### Q: 端口冲突怎么办？

A: 如果 3000 端口被占用，服务器会自动尝试 3001、3002 等端口。
   - 查看启动日志确认实际端口
   - 在百度开放平台添加对应端口的回调地址

### Q: 还是报错怎么办？

A: 检查以下几点：
1. 百度开放平台的回调地址是否添加成功
2. `.env.local` 中的回调地址是否与百度平台配置一致
3. 是否重启了开发服务器
4. 浏览器控制台是否有其他错误

### Q: 生产环境怎么配置？

A: 生产环境需要：
1. 使用真实域名（如 `https://yourdomain.com`）
2. 在百度开放平台添加生产回调地址
3. 更新环境变量为生产域名

示例：
```env
BAIDU_REDIRECT_URI=https://yourdomain.com/baidu/callback
```

## 完整的环境变量示例

```env
# 百度网盘 API 配置
BAIDU_APP_ID=121587176
BAIDU_APP_KEY=Gjh001ifRiKb0v1OVaOjRvI7T2lNGpEk
BAIDU_SECRET_KEY=WoG7GrzbnNssLLBUjuisrfzJ9IIzfSNX
BAIDU_REDIRECT_URI=http://localhost:3002/baidu/callback

# JWT 密钥
JWT_SECRET=your-secret-key-change-in-production
```

## 测试流程

完成配置后，按以下流程测试：

1. 启动服务器: `npm run dev`
2. 访问播放器: http://localhost:3002
3. 点击 "连接百度网盘"
4. 应该跳转到百度授权页面（而不是错误页）
5. 授权后自动返回播放器
6. 输入音乐目录路径
7. 点击 "加载音乐文件"
8. 开始播放音乐
