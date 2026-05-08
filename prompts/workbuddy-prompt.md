# WorkBuddy AI 协作 Prompt

## 有效模式

### 任务分解
先创建 TaskCreate 列表，再逐个标记 in_progress → completed。

### 并行执行
无依赖的独立任务使用 Agent fork 并行执行。

### 数据先行
先定义数据结构和类型，再写组件。

### 构建验证
每次修改后立即构建，错误集中修复。

## 经验教训

1. JSON 文件不能包含注释
2. useSearchParams 需要 Suspense 包裹
3. 数据文件放在根 data/ 目录，避免版本迁移时的路径混乱
4. 版本目录在创建时就建立，避免事后迁移
5. 先定义类型再写数据，类型安全优先
