# 《问剑》AI 3D 角色资产投放目录 (`public/models/`)

把你用 **腾讯混元 3D / Tripo3D / Meshy + Mixamo** 生成并绑好骨骼的 `.glb` 文件直接放入本文件夹即可，放入后告诉我一声，我来无缝接入《问剑》水墨渲染引擎与 20 招武侠连招系统！

## 推荐文件名约定
- **`hero.glb`** — 主角「斗笠披风大侠」绑定好人形骨骼的本体模型（**空手 A-Pose**，无需带剑；我们的八面汉剑与单道水墨飞白剑痕会自动挂载到右手骨骼上）
- **可选动捕动作切片（如从 Mixamo / Tripo / Meshy 单独导出）**：
  - `hero_anim_idle.glb`（持剑待机）
  - `hero_anim_run.glb`（疾行奔跑）
  - `hero_anim_dodge.glb`（闪避翻滚/滑步）
  - `hero_anim_slash1.glb` ~ `hero_anim_slash5.glb`（轻击五连）
  - `hero_anim_heavy1.glb` ~ `hero_anim_heavy3.glb`（重击三连）
  - `hero_anim_jump.glb`（轻功起跳）
  *(如果所有动画已经打包在同一个 `hero.glb` 里，直接只放一个 `hero.glb` 也完全支持！)*
