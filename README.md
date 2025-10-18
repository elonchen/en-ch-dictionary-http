# MDX HTTP Server

一个简单的HTTP服务器，用于查询MDX格式的字典文件，已包含一个强大的简明英汉字典。

## 项目介绍

MDX HTTP Server 是一个基于 Express.js 的轻量级服务器应用，提供HTTP接口来查询MDX格式的字典文件。该项目支持快速的单词查询功能，可以轻松集成到其他应用中。本项目中的简明英汉字典数据来自[ECDICT](https://github.com/skywind3000/ECDICT)

### 主要功能

- 📖 支持MDX格式字典文件查询
- 🚀 基于Express.js的高效HTTP服务
- 🔄 支持CORS跨域请求
- 🔍 快速单词查询API

## 项目结构

```
mdx/nodejs/
├── server.js                      # 主服务器文件
├── 简明英汉字典增强版.mdx         # MDX字典文件
├── package.json                   # 项目依赖配置
├── .gitignore                     # Git忽略文件
└── README.md                      # 项目说明文档
```

## 环境要求

- Node.js >= 14.0.0
- npm 或 yarn 或 pnpm

## 安装步骤

### 1. 安装依赖

```bash
npm install
```

或使用 yarn：
```bash
yarn install
```

或使用 pnpm：
```bash
pnpm install
```

### 2. 确保字典文件存在

确保 `简明英汉字典增强版.mdx` 文件在项目根目录中。

## 使用方法

### 启动服务器

**生产环境：**
```bash
npm start
```

**开发环境（自动重启）：**
```bash
npm run dev
```

服务器将在 `http://localhost:3000` 启动。

### API 接口

#### 查询单词

**请求：**
```
GET /lookup/:word
```

**参数：**
- `word` (string): 要查询的单词

**示例：**
```bash
curl http://localhost:3000/lookup/hello
```

**成功响应 (200)：**
```json
{
  "word": "hello",
  "definition": "你好；打招呼"
}
```

**失败响应 (404)：**
```json
{
  "error": "Word not found"
}
```

## 技术栈

- **Express.js** - Web框架
- **CORS** - 跨域资源共享
- **js-mdict** - MDX字典文件解析库

## 依赖说明

| 包名 | 版本 | 说明 |
|------|------|------|
| express | ^4.18.2 | Web应用框架 |
| cors | ^2.8.5 | 跨域请求处理 |
| js-mdict | ^1.0.0 | MDX文件解析 |
| nodemon | ^3.0.1 | 开发工具，自动重启服务器 |

## 常见问题

### Q: 如何更换字典文件？
A: 修改 `server.js` 第8行的字典文件路径：
```javascript
const dict = new MDX('你的字典文件.mdx');
```

### Q: 如何修改服务器端口？
A: 修改 `server.js` 最后一行的端口号：
```javascript
app.listen(3000, () => console.log('Server running on port 3000'));
```

### Q: 如何在其他机器上访问服务器？
A: 修改监听地址，将 `localhost` 改为 `0.0.0.0`：
```javascript
app.listen(3000, '0.0.0.0', () => console.log('Server running on port 3000'));
```

## 许可证

MIT

## 致谢

感谢以下项目的支持：

- [js-mdict](https://github.com/terasum/js-mdict) - MDX文件解析库
- [ECDICT](https://github.com/skywind3000/ECDICT) - 英文词典数据源

## 贡献

欢迎提交Issue和Pull Request！

