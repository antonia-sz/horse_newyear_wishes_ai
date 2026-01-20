# 🐴 马年新年祝福网页

一个喜庆的马年祝福网页。在网页中输入名字后，AI会自动为你生成个性化马年祝福语。

## 📸 效果展示

| 首页 | 祝福页 |
|:---:|:---:|
| ![首页](images/preview1.png) | ![祝福页](images/preview2.png) |
| ![祝福卡片](images/preview3.png) | ![分享弹窗](images/preview4.png) |

## ✨ 功能特点

- **AI 祝福生成**：输入名字后，调用 DeepSeek API 自动生成 8 句马年特色祝福语
- **精美动画效果**：烟花绽放、金币飘落、红包飘落等新年氛围特效
- **中国风设计**：金色祥云、红灯笼、喜庆配色
- **分享功能**：支持一键复制链接分享给朋友

## 🛠️ 技术栈

- **前端**：HTML + CSS + JavaScript
- **后端**：Node.js + Express
- **AI 接口**：DeepSeek Chat API

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

创建 `.env` 文件，添加 DeepSeek API Key：

```
DEEPSEEK_API_KEY=你的API密钥
```

### 3. 启动服务

```bash
node server.js
```

### 4. 访问应用

打开浏览器访问：http://localhost:3000

## 📁 项目结构

```
├── index.html      # 主页面
├── style.css       # 样式文件
├── script.js       # 前端交互逻辑
├── server.js       # Express 后端服务
├── package.json    # 项目配置
└── .env            # 环境变量（需自行创建）
```

## 📝 使用说明

1. 在首页输入你朋友的名字
2. 点击「送出祝福」等待 AI 生成祝福语
3. 点击「收取祝福」查看精美的祝福卡片
4. 5 秒后会弹出分享弹窗，可复制链接分享

## ⚠️ 注意事项

- 请勿将 `.env` 文件上传到公开仓库
- 需要有效的 DeepSeek API Key 才能正常使用


