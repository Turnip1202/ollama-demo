# PowerShell 5 命令语法规则

## 正确做法
1. PowerShell 5 不支持 `&&` 和 `||` 运算符
2. 所有需要连接的命令必须使用分号 `;` 分隔
3. 命令将按顺序执行，无论前一个命令是否成功

## 示例
```powershell
# npm 命令
npm run build; npm start

# Maven 命令
mvn clean install; mvn exec:java "-Dexec.mainClass=com.ollama.demo.OllamaDemo"

# 目录切换与命令组合
cd project-folder; npm install

# 多命令序列
mkdir new-folder; cd new-folder; git init
```