# Rust Ollama Client

This project demonstrates how to use Ollama with Rust using the reqwest library for direct API calls, providing a lightweight and efficient LLM integration.

## 项目概述

该项目使用 Rust 语言和 reqwest 库直接调用 Ollama API，展示了如何在高性能语言中实现 LLM 集成，适合对性能要求较高的应用场景。

## 环境要求

- Rust 1.70+ 已安装（可通过 rustup 安装）
- Cargo 包管理器（Rust 安装时自动包含）
- Ollama 服务运行在本地默认端口 11434

## 安装步骤

1. **进入项目目录**
   ```bash
   cd rust-ollama
   ```

2. **构建项目**
   ```bash
   cargo build
   ```

## 执行指南

### 运行项目

```bash
cargo run
```

### 功能演示

运行后将展示以下功能：

1. **列出可用模型**：显示 Ollama 中已下载的所有模型
2. **基本文本生成**：从简单提示生成文本响应
3. **聊天功能演示**：模拟用户与 AI 助手的对话
4. **提示模板用法**：展示如何创建参数化的提示

## 核心代码结构

- **src/main.rs**：主程序文件
  - **OllamaClient 结构体**：封装与 Ollama API 的交互
    - `generate`：文本生成方法
    - `chat`：聊天功能方法
    - `list_models`：列出可用模型方法
  - **数据结构定义**：用于序列化和反序列化 API 请求/响应

## 依赖说明

- `reqwest`：HTTP 客户端库，用于与 Ollama API 通信
- `serde`：JSON 序列化/反序列化库
- `serde_json`：JSON 处理库
- `tokio`：异步运行时（用于支持 reqwest 的阻塞模式）

## 开发与调试

### 查看依赖

```bash
cargo tree
```

### 运行测试

```bash
cargo test
```

### 优化构建

```bash
cargo build --release
cargo run --release
```

## 注意事项

- 确保 Ollama 服务已启动：`ollama run llama3.1:8b`
- Rust 项目首次构建会下载依赖，可能需要一些时间
- 如需修改模型或端口，请在代码中调整 `OLLAMA_BASE_URL` 和 `DEFAULT_MODEL` 常量

