# JavaScript Ollama Client

This project demonstrates how to use Ollama with LangChain.js in JavaScript.

## 项目概述

该项目使用 LangChain.js 框架与本地运行的 Ollama 服务进行交互，实现了多种常见的 LLM 应用场景。

## 环境要求

- Node.js 16+ 已安装
- Ollama 服务运行在本地默认端口 11434

## 安装步骤

1. **进入项目目录**
   ```bash
   cd js-ollama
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

### 功能演示

运行后将展示以下功能：

1. **列出可用模型**：显示 Ollama 中已下载的所有模型
2. **基本文本生成**：从简单提示生成文本响应
3. **使用提示模板**：通过参数化模板生成定制化内容
4. **聊天功能演示**：模拟用户与 AI 助手的对话
5. **顺序链示例**：展示如何将多个 LLM 调用串联起来

## 核心代码结构

- **index.js**：主程序文件，包含所有示例功能
  - OllamaClient 类：封装与 Ollama 的交互
  - main 函数：执行演示流程

## 依赖说明

- `langchain`：核心框架，提供 LLM 应用开发的基础功能
- `@langchain/community`：社区扩展，包含 Ollama 集成

## 注意事项

- 确保 Ollama 服务已启动：`ollama run llama3.1:8b`
- 如需修改模型或端口，请在代码中调整相关参数
- 首次运行会下载依赖包，可能需要一些时间

