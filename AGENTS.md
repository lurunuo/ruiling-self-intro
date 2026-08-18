# 项目技术上下文

## 项目概述
黄睿灵个人技术作品集官网，面向 2026 秋招应届毕业生，定位机器人算法工程师岗位。

## 技术栈
- 静态 HTML + CSS + 原生 JS（Vite 作为构建工具，非 React 工程）
- 入口：`index.html` + `styles.css` + `script.js`
- 构建：`pnpm run build`（tsc --noEmit + vite build）
- 开发：`pnpm run dev`（vite --port 3015）

## Architecture
- `index.html`：页面结构，含 Hero / 关于我 / 技术栈 / 项目经历(Case Studies) / 联系我 / 页脚 / 视频模态弹窗
- `styles.css`：全部样式，设计令牌在 `:root`，Case Study 卡片样式在文件后半部，视频模态样式在动画段之前
- `script.js`：IIFE 封装，含导航/表单/滚动动画/导航高亮/视频模态弹窗逻辑
- `videos/`：本地 MP4/GIF 媒体存放目录（已迁移至云存储），通过 `data-video` 或 `data-gif` 属性引用 CDN URL，文件名与案例编号对应
<!-- - `functions/send-contact-email/index.ts`：Meoo Cloud Edge Function，服务端邮件发送逻辑 -->

### 媒体资源引用规范
- **所有视频和图片必须使用 Meoo Cloud CDN URL**，格式为 `https://conversation.cdn.meoo.host/conversations/{conversationId}/video|image/{date}/{filename}?auth_key={key}`
- **禁止在代码中使用本地相对路径**（如 `./videos/case1.mp4`），必须从 `.assets_mapping` 第 3 列获取 CDN URL
- **Ruiling_Portfolio 存储桶**：已创建公开访问存储桶（id: `ruiling_portfolio`），用于存放项目媒体资源；当前媒体文件通过平台对话上传自动获得永久 CDN 链接
- **大文件处理**：超过 50MB 的文件不会下载到沙箱本地，`.assets_mapping` 中 local_path 标记为 `⚠️`，但 CDN URL 仍可正常使用

### 视频/GIF 模态弹窗数据流
1. `.video-trigger` 元素携带 `data-video`（MP4 路径）或 `data-gif`（GIF 路径）和 `data-title`（弹窗标题）
2. 点击/Enter/Space 触发 `openVideoModal()`，根据文件扩展名自动判断媒体类型：
   - GIF：动态创建 `<img>` 注入 `#videoModalBody`，`onload` 事件读取 `naturalWidth/naturalHeight` 计算宽高比
   - MP4：动态创建 `<video>` 注入 `#videoModalBody`，`loadedmetadata` 事件读取 `videoWidth/videoHeight` 计算宽高比
3. 宽高比 >1.2 加 `.video-landscape`，<0.8 加 `.video-portrait`，实现横屏/竖屏自适应
4. 关闭途径：× 按钮 / 背景点击 / ESC 键，关闭时 video 执行 `pause()` + `src=''` + `load()` 释放资源，img 直接置 null

### 案例研究排序规则
- 按时间由近到远排列（降序），编号 01→05 对应从最新到最早的项目
- 当前顺序：01(2025.10–2026.03) → 02(2025.04–2025.10) → 03(2024.11–2025.03) → 04(2023.10–2024.02) → 05(2022.02–2022.08)
- 媒体文件命名与编号对应：`case{N}-{项目名}.mp4`（全部统一为 MP4 格式）
- **所有视频均通过 Meoo Cloud CDN URL 引用**，不再使用本地相对路径

## What Didn't Work
- ❌ 视频播放按钮初始 `opacity: 0`（仅 hover 显示）→ 截图静态验证时不可见，误判为功能缺失 → 改为默认 `opacity: 0.7`，hover 时 `opacity: 1` + `scale(1)`
- ❌ 证件照使用固定宽高但无 `object-fit` → 图片被拉伸变形 → 添加 `object-fit: cover` + `object-position: center` 保持比例
- ❌ mailto 协议依赖用户本地邮件客户端 → 部分用户无配置导致无法发送 → 改用 Meoo Cloud Edge Function 服务端发送

## Lessons
- 静态截图工具无法捕获 hover 状态，涉及 hover 交互的元素需有默认可见态才能通过视觉验证
- `<script src>` 不加 `type="module"` 时 Vite 会警告但不影响构建产物，属模板既有行为
- 媒体类型检测应基于文件扩展名而非属性名，避免 HTML 属性遗漏导致功能失效
- 用户上传图片必须使用 CDN URL（`.assets_mapping` 第 4 列），禁止写本地路径进代码
- Edge Function 调用需从平台生成的 `client.ts` 导入 `supabaseUrl` 和 `projectUrlId`，禁止硬编码或使用环境变量直接读取
- 联系表单删除后需同步清理 script.js 中相关 DOM 引用、事件监听和辅助函数，避免残留代码报错
