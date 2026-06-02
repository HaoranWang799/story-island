# StoryPal Browser Acceptance Report

当前验收范围：

- 故事首页展示今日故事、分类和年龄段
- `POST /api/story/generate` 返回适龄故事 JSON
- `POST /api/story/message` 对不适合儿童的话题返回安全引导
- 故事广场展示安全故事分享
- 阅读成长记录展示共读数据

运行方式：

```bash
npm run dev:all
node server/browser-acceptance-test.js
```
