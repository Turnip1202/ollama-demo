# TypeScript Ollama Client

This project demonstrates how to use Ollama with LangChain.js in TypeScript, leveraging type safety and modern JavaScript features.

## 项目概述

该项目使用 TypeScript 版本的 LangChain.js 框架与本地 Ollama 服务交互，提供了完整的类型定义和安全的 LLM 应用开发体验。

## 环境要求

- Node.js 16+ 已安装
- TypeScript 5.3+ 已安装（可选，项目已包含开发依赖）
- Ollama 服务运行在本地默认端口 11434

## 安装步骤

1. **进入项目目录**
   ```bash
   cd ts-ollama
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

## 执行指南

### 运行项目

```bash
npm start
```

该命令会自动完成：
- TypeScript 代码编译
- 生成 JavaScript 输出文件
- 运行编译后的程序

### 功能演示

运行后将展示以下功能：

1. **列出可用模型**：显示 Ollama 中已下载的所有模型
2. **基本文本生成**：从简单提示生成文本响应
3. **使用提示模板**：通过参数化模板生成定制化内容
4. **类型化聊天消息**：使用类型安全的消息格式进行对话
5. **顺序链示例**：展示如何将多个 LLM 调用串联起来

## 核心代码结构

- **src/index.ts**：TypeScript 主程序文件
  - 类型安全的 Ollama 客户端配置
  - 完整的错误处理机制
  - 模块化的功能示例

## 构建与开发

### 单独编译

```bash
npm run build
```

### 开发模式

可以使用以下命令进行开发（需额外安装 ts-node）：

```bash
npm install -D ts-node
npx ts-node src/index.ts
```

## 依赖说明

- `langchain`：核心框架，提供 LLM 应用开发的基础功能
- `@langchain/community`：社区扩展，包含 Ollama 集成
- `typescript`：TypeScript 编译器
- `@types/node`：Node.js 类型定义

## 注意事项

- 确保 Ollama 服务已启动：`ollama run llama3.1:8b`
- TypeScript 配置在 `tsconfig.json` 文件中
- 如需修改模型或端口，请在代码中调整相关参数

