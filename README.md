# 小小故事岛 / StoryPal

面向儿童和青少年的 AI 讲故事 Agent。产品聚焦睡前故事、互动冒险、成长陪伴、科普百科、成语故事、情绪管理和亲子共读。

## 技术栈

- React 18 + Vite 5
- React Router 6
- Express API
- Grok Provider + Mock fallback

## 快速开始

```bash
npm install
npm run dev:all
```

前端默认运行在 Vite 开发端口，后端入口为 `server/index.js`，默认端口 `3100`。

## 核心 API

- `POST /api/story/generate`
- `POST /api/story/message`
- `DELETE /api/story/memory`
- `POST /api/health/plan`
- `GET /api/community/posts`

## 安全边界

StoryPal 默认只生成适合 3-16 岁的内容。前端和后端都会对不适合儿童的话题做基础拦截，并返回安全引导：

> 这个话题不适合小朋友，我们可以换一个有趣又安全的故事主题，比如太空、动物、魔法森林或者友情冒险。

## 页面

- 故事首页
- 和故事伙伴聊天
- 生成故事
- 故事朗读
- 故事播放器
- 故事广场
- 阅读成长记录
- 我的故事书架
- 家长设置
- 儿童隐私与安全
- 故事商店 / 主题包
