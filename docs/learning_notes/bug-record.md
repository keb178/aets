# Bug 记录

## 格式

```
日期: YYYY-MM-DD
问题: [标题]
原因: [分析]
解决: [方案]
状态: [已修复/待解决]
```

## 已记录 Bug

```
日期: 2026-05-08
问题: JSON 注释导致构建失败
原因: technology-nodes.json 包含 // 注释，JSON 标准不支持
解决: 使用 Node.js 脚本移除所有注释
状态: 已修复
```

```
日期: 2026-05-08
问题: useSearchParams 未包裹 Suspense
原因: Next.js 要求使用 useSearchParams 的组件必须包裹在 Suspense 边界内
解决: 在 timeline 页面添加 Suspense wrapper
状态: 已修复
```

```
日期: 2026-05-08
问题: Turbopack 找不到 data 目录
原因: data 目录在 src 外部，路径穿越导致模块解析失败
解决: 将 data 移入 src/data 并使用 @/data/ 导入
状态: 已修复
```
