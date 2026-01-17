# 沉浸式音乐播放器

一个支持桌面端和移动端的网页版在线音乐播放器,采用 Next.js 14 + TypeScript 技术栈,使用温馨主题色设计。**支持百度网盘音乐文件播放**。

## 功能特性

- **播放控制**: 播放/暂停、上一曲/下一曲、进度拖动
- **播放模式**: 顺序播放、列表循环、单曲循环、随机播放
- **歌词显示**: LRC 格式歌词解析、实时同步高亮、平滑滚动
- **沉浸式体验**: 模糊专辑背景 + 旋转封面动画
- **响应式设计**: 自动适配桌面端和移动端
- **百度网盘集成**: 连接百度网盘,播放你的音乐收藏

## 技术栈

- **框架**: Next.js 14 (App Router) + TypeScript 5
- **样式**: Tailwind CSS 3.3+ (温馨主题色)
- **UI 组件**: Radix UI + shadcn/ui 风格
- **图标**: Lucide React
- **动画**: Framer Motion
- **音频**: HTML5 Audio API
- **状态管理**: React Context API

## 快速开始

### 环境配置

1. 复制环境变量文件:

```bash
cp .env.example .env.local
```

2. 配置百度网盘 API (可选,用于从百度网盘加载音乐):
   - 访问 [百度开发者中心](https://pan.baidu.com/union/apply/apply) 创建应用
   - 获取 APP_KEY 和 SECRET_KEY
   - 更新 `.env.local` 文件中的配置

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

打开浏览器访问 [http://localhost:3002](http://localhost:3002)

### 构建生产版本

```bash
npm run build
npm run start
```

## 项目结构

```
music-player/
├── src/
│   ├── app/                    # Next.js App Router
│   ├── components/
│   │   ├── ui/                # UI 组件
│   │   └── player/            # 播放器组件
│   ├── types/                 # TypeScript 类型
│   ├── lib/                   # 工具函数
│   ├── hooks/                 # 自定义 Hooks
│   └── data/                  # Mock 数据
├── public/                    # 静态资源
└── package.json
```

## 使用说明

### 方式一: 使用百度网盘音乐 (推荐)

1. 在百度网盘中创建 `/音乐` 目录,并上传音频文件 (支持 mp3, flac, wav, m4a 等格式)
2. 点击 "连接百度网盘" 按钮进行授权
3. 授权成功后,输入音乐目录路径 (默认 `/音乐`)
4. 点击 "加载音乐文件" 自动获取歌曲列表
5. 开始播放你的音乐收藏

**文件命名建议**: 使用 `艺术家 - 歌曲名.mp3` 格式,播放器会自动解析歌手和歌名

### 方式二: 使用 Mock 数据

直接访问播放器,会加载预置的示例歌曲数据用于测试

- **粉色** (#FFB6C1): 主按钮、高亮文字
- **桃色** (#FFDAB9): 渐变辅色
- **天空蓝** (#87CEEB): 进度条
- **薰衣草紫** (#E6E6FA): 背景
- **薄荷绿** (#98FF98): 音量控制

## 后续计划

- [x] 集成百度网盘 API 获取歌曲列表
- [ ] 移动端底部播放条 + 全屏展开
- [ ] 播放历史记录
- [ ] 自定义播放列表管理
- [ ] 音频均衡器
- [ ] 支持更多云存储服务 (阿里云盘、OneDrive 等)

## 许可证

MIT
