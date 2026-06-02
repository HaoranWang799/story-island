# StoryPal Refactor Log

本次重构将项目从旧定位迁移为儿童少年 AI 讲故事 Agent。

主要变更：

- 新增 StoryPal 后端 API 与安全 prompt
- 新增前端 story API 封装
- 替换页面为故事首页、聊天、生成故事、朗读、播放器、广场、成长记录、书架、家长设置、隐私安全和主题包商店
- 替换 `src/data` 与 `server/data` 为儿童安全故事内容
- 将旧兼容入口转接到 story service
