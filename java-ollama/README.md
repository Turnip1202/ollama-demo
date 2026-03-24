# Java Ollama Client

This project demonstrates how to use Ollama with LangChain4j in Java, providing a robust enterprise-grade LLM integration solution.

## 项目概述

该项目使用 LangChain4j 框架与本地 Ollama 服务进行交互，采用标准 Maven 项目结构，适合企业级 Java 应用开发。

## 环境要求

- Java 17+ JDK 已安装
- Maven 3.6+ 已安装
- Ollama 服务运行在本地默认端口 11434

## 安装步骤

1. **进入项目目录**
   ```bash
   cd java-ollama
   ```

2. **编译项目**
   ```bash
   mvn clean install
   ```

## 执行指南

### 方法一：直接运行（推荐）

#### Linux/Mac 或 Windows Command Prompt

```bash
mvn exec:java -Dexec.mainClass="com.ollama.demo.OllamaDemo"
```

#### Windows PowerShell

```powershell
mvn exec:java "-Dexec.mainClass=com.ollama.demo.OllamaDemo"
```

或使用另一种格式：

```powershell
mvn exec:java '-Dexec.mainClass="com.ollama.demo.OllamaDemo"'
```

该方法会自动处理类路径和依赖，适合快速运行和测试。

### 方法二：打包成 JAR 文件

```bash
# 打包项目
mvn package

# 运行生成的 JAR 文件
java -jar target/java-ollama-1.0-SNAPSHOT-jar-with-dependencies.jar
```

此方法生成一个包含所有依赖的可执行 JAR 文件，适合部署和分发。

### 功能演示

运行后将展示以下功能：

1. **基本文本生成**：从简单提示生成文本响应
2. **使用提示模板**：通过参数化模板生成定制化内容
3. **聊天功能演示**：模拟用户与 AI 助手的对话
4. **结构化提示**：使用 Java 记录类创建类型安全的提示
5. **顺序链处理**：展示如何将多个 LLM 调用串联起来

## 项目结构

```
java-ollama/
├── src/
│   └── main/
│       └── java/
│           └── com/
│               └── ollama/
│                   └── demo/
│                       └── OllamaDemo.java   # 主程序文件
├── pom.xml                                   # Maven 配置文件
└── README.md                                 # 项目说明文档
```

## 核心代码解析

- **OllamaDemo.java**：主程序类
  - OllamaLanguageModel：文本生成模型
  - ChatLanguageModel：聊天模型
  - PromptTemplate：提示模板生成
  - StructuredPrompt：结构化提示处理

## Maven 配置说明

- **依赖管理**：通过 pom.xml 管理所有第三方库
- **构建插件**：使用 maven-assembly-plugin 生成可执行 JAR
- **编译设置**：使用 Java 17 作为目标版本

## 依赖说明

- `dev.langchain4j:langchain4j`：核心框架
- `dev.langchain4j:langchain4j-ollama`：Ollama 集成
- `org.slf4j:slf4j-simple`：日志框架

## 注意事项

- 确保 Ollama 服务已启动：`ollama run llama3.1:8b`
- 如需修改模型或端口，请在代码中调整相关参数
- 首次构建会下载大量依赖包，可能需要一些时间

