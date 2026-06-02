# StoryPal Architecture Summary

StoryPal 保持 Vite + React + Express 架构。

后端分层：

```text
Routes → Controllers → Services → Providers
```

核心模块：

- `server/routes/story.js`
- `server/controllers/storyController.js`
- `server/services/storyService.js`
- `server/providers/grokProvider.js`
- `server/providers/mockProvider.js`
- `server/story/safety.js`

核心 API：

- `POST /api/story/generate`
- `POST /api/story/message`
- `DELETE /api/story/memory`

旧路径保留为兼容入口，实际内容转接到儿童安全故事服务。
