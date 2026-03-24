# Python Ollama Client

This project demonstrates how to use Ollama with LangChain in Python, leveraging the rich ecosystem and ease of use of Python for LLM application development.

## 项目概述

该项目使用 Python 语言和 LangChain 框架与本地 Ollama 服务进行交互，展示了 Python 生态系统在 LLM 应用开发中的优势和便利性。

## 环境要求

- Python 3.8+ 已安装
- pip 包管理器（Python 安装时自动包含）
- Ollama 服务运行在本地默认端口 11434

## 安装步骤

1. **进入项目目录**
   ```bash
   cd python-ollama
   ```

2. **创建虚拟环境（推荐）**
   ```bash
   # Windows
   python -m venv venv
   .\venv\Scripts\activate

   # Linux/Mac
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **安装依赖**
   ```bash
   pip install -r requirements.txt
   ```

## 执行指南

### 运行项目

```bash
python main.py
```

### 功能演示

运行后将展示以下功能：

1. **基本文本生成**：从简单提示生成文本响应
2. **使用提示模板**：通过参数化模板生成定制化内容
3. **聊天功能演示**：模拟用户与 AI 助手的对话
4. **顺序链示例**：展示如何将多个 LLM 调用串联起来
5. **多轮对话示例**：模拟连续的对话交互

## 核心代码结构

- **main.py**：主程序文件
  - **OllamaLLM**：文本生成模型
  - **ChatOllama**：聊天模型
  - **PromptTemplate**：提示模板生成器
  - **LLMChain**：单步调用链
  - **SequentialChain**：多步调用链

## 依赖说明

- `langchain`：核心框架，提供 LLM 应用开发的基础功能
- `langchain-ollama`：Ollama 集成扩展
- `python-dotenv`：环境变量管理（预留用于配置文件支持）

## 开发与调试

### 查看已安装包

```bash
pip list
```

### 更新依赖

```bash
pip install --upgrade -r requirements.txt
```

### 交互式开发

可以使用 Jupyter Notebook 进行交互式开发：

```bash
pip install jupyter
jupyter notebook
```

## 注意事项

- 确保 Ollama 服务已启动：`ollama run llama3.1:8b`
- 虚拟环境使用完成后可以通过 `deactivate` 命令退出
- 如需修改模型或端口，请在代码中调整相关参数

