# MCMIS frontend agent guide

## Project

MCMIS（海洋中心监测信息系统）前端，基于 React 19、TypeScript、Umi Max 4、Ant Design 6 和 ProComponents 3。Node.js 版本必须不低于 22，包管理器统一使用 npm，并提交 package-lock.json。

## Commands

- npm run dev 或 npm start：启动本地联调环境，不启用 Mock。
- npm test：运行 Vitest 测试。
- npm run lint：运行 Biome 和 TypeScript 检查。
- npx antd lint ./src：检查 Ant Design 用法。
- npm run build：执行生产构建。
- npm run openapi：从 http://localhost:8080/v3/api-docs 重新生成接口。

提交前至少执行测试、lint、Ant Design lint 和生产构建。

## Architecture

- config/routes.ts 静态注册页面；左侧菜单由 GET /auth/menus 按最终有效权限动态返回。
- src/app.tsx 管理初始用户、ProLayout 菜单和请求基础地址。
- src/access.ts 根据当前用户角色与权限码提供路由访问判断。
- src/requestErrorConfig.ts 负责统一响应、Token 注入、刷新和错误处理。
- src/services/authentication.ts 封装登录、当前用户、菜单和注销流程。
- src/services/mcmis-api/ 是 OpenAPI 生成目录，禁止手工编辑；应修正后端声明或生成配置后重新生成。
- 普通分页与日志游标分页统一使用 src/utils/proTableRequest.ts 中的适配器。

系统业务文案直接使用中文，不新增业务国际化消息键。后端鉴权是最终安全边界，菜单隐藏和前端路由权限不能代替接口鉴权。

## Development rules

- 使用 Biome，不引入 ESLint 或 Prettier。
- TypeScript 保持严格类型，不用 any 绕过生成类型或响应结构。
- 新页面需同时核对静态路由、src/access.ts、后端菜单路径和权限码。
- 新接口优先完善后端 OpenAPI，再执行 npm run openapi；不要重复手写 URL 和 DTO。
- 不提交 Token、密码、密钥、真实生产地址或本地环境文件。
- 不恢复 Ant Design Pro 示例页、Mock、Cloudflare Worker、官方统计 ID 或外部演示服务。
- 保持改动聚焦，避免无关格式化和大范围重构；提交信息遵守 Conventional Commits。

详细流程见 docs/frontend-development-workflow.md。

## Ant Design assistance

仓库保留了 .claude/skills/ 和 .agents/skills/ 中的 Ant Design 辅助说明。修改 Ant Design 组件前，可使用 npx antd info <Component> 查看当前版本 API；不要凭旧版本经验猜测属性。
