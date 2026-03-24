# PowerShell 5 命令语法规则

## 规则 ID
POWERSHELL-001

## 规则名称
PowerShell 5 命令连接运算符限制

## 问题描述
PowerShell 5 及以下版本不支持 Unix/Linux/macOS 终端中常用的 `&&`（逻辑与）和 `||`（逻辑或）运算符来连接多个命令。当在 PowerShell 5 中使用这些运算符时，会收到语法错误：
```
标记“&&”不是此版本中的有效语句分隔符。
```

## 解决方案
在 PowerShell 5 中，应使用分号 `;` 来分隔多个命令，使其按顺序执行。

## 适用范围
所有需要在 PowerShell 5 环境中执行的命令序列，包括但不限于：
- npm/yarn 命令
- Maven/Gradle 命令
- git 命令
- 目录操作与命令组合

## 示例

### 1. npm 构建与运行
```powershell
# 错误（PowerShell 5 不支持）
npm run build && npm start

# 正确
npm run build; npm start
```

### 2. Maven 编译与执行
```powershell
# 错误（PowerShell 5 不支持）
mvn clean install && mvn exec:java "-Dexec.mainClass=com.ollama.demo.OllamaDemo"

# 正确
mvn clean install; mvn exec:java "-Dexec.mainClass=com.ollama.demo.OllamaDemo"
```

### 3. 目录切换与初始化
```powershell
# 错误（PowerShell 5 不支持）
cd new-project && git init && npm init -y

# 正确
cd new-project; git init; npm init -y
```

### 4. 多重构建命令
```powershell
# 错误（PowerShell 5 不支持）
rm -rf dist && tsc && node dist/index.js

# 正确
rm -rf dist; tsc; node dist/index.js
```

## 注意事项

1. **执行行为差异**：
   - 使用 `&&` 时，只有前一个命令成功，后续命令才会执行
   - 使用 `;` 时，无论前一个命令是否成功，后续命令都会继续执行

2. **条件执行替代方案**：
   如果需要实现类似 `&&` 的条件执行效果，可以使用 PowerShell 的条件语句：
   ```powershell
   if (npm run build -ErrorAction SilentlyContinue) { npm start }
   ```

3. **PowerShell 版本升级**：
   PowerShell 7+ 支持 `&&` 和 `||` 运算符，可考虑升级 PowerShell 版本以获得更好的兼容性。

4. **跨平台脚本注意事项**：
   在编写跨平台脚本时，应避免使用 `&&` 和 `||`，或为不同平台提供不同的命令版本。

## 验证方法
在 PowerShell 5 环境中执行包含 `;` 分隔符的命令序列，验证命令是否按预期顺序执行。