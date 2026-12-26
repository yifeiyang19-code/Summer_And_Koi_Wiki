# 桃子与锦鲤 Wiki

运行 Node.js 命令 node build.mjs 生成网站。静态托管目录为 dist/。可在浏览器直接打开 dist/index.html 阅读和搜索。

## 维护

- 入门与模组首领在 articles.mjs，新增首领与小 Boss 在 encounters.mjs，物品获取方式在 item-articles.mjs。双中括号内填写目标条目 ID，例如 [[shrine]]。构建会检查重复 ID、分类及缺失的引用和图片。
- 首领招式分别在 mod-fights.txt 与 vanilla-fights.txt。每个首领或小 Boss 都要有阶段。每行填写中文招名、预警、命中、应对，再填写对应四项英文，各项用竖线分隔。停用的遭遇保留在历史招式栏。小怪在 enemies.mjs 和 enemy-english.mjs，派生单位的存在条件写进各自条目。
- 重点装备的实战效果在 equipment-effects.mjs。加成、触发条件、范围和冷却以当前实现或游戏内提示为准。原版首领的条目概述常见打法，详细的原版难度差异可查 Terraria Wiki。
- 物品索引快照在 item-localization.json。更新时在本目录运行 PowerShell 7 命令 ./collect-items.ps1 -ModSource <当前源码目录> -RuntimeCatalog <新运行时目录 JSON> -HjsonDll <Hjson.dll>。脚本从正式源码的具体 ModItem 类型和中英文本地化导出名称及物品提示。运行时拼接的提示与未本地化的类型可能需要手动补充。原始游戏文本由相应模组版本决定。
- 首领机制、掉落和配方核对工作区的 docs/requirements/ 与 work/digger-1.5.57/SummerAndKoi/。旧规格与已接入逻辑冲突时，以当前实现为准。build.mjs 页脚分别标示批量快照与单独核对条目的版本。
- wiki-tables.mjs 保存结构化配方和掉落，以及 1.5.213 新增首领与对应物品。观察者的 8 张图从正式源码 Content/MysteriousWatcher/、Assets/BossMedals/ 与 Assets/BossTrophies/ 复制到 dist/media/game/，动画帧数与时长取自游戏注册代码。生成新运行时快照时，应将这些单独录入的物品合并进索引，按现有条目 ID 去重。
- 中文版在 dist，英文版在 dist/en。正文翻译在 english.mjs，物品名称和提示从两种游戏本地化导出。新增条目时要核对两边链接和搜索结果。
- 首屏及部分实机画面沿用[模组专题站媒体](../summer-and-koi/dist/media/)。余孽聚合体的画面来自 `outputs/amalgamation-battle/余孽聚合体战斗.mp4` 的 58 秒处，融合巨鳄画面来自 `outputs/swampdile-battle/融合巨鳄 v1.5.128 新版实战.mp4` 的 48 秒处。人物贴图、装备图标和奖章用 `python collect-portraits.py --source <当前源码目录> --native <原版贴图导出目录> --art-root <docs/art-source>` 从正式素材复制并记录帧坐标。百鬼之首采用《百鬼夜行》早期造型预览。

## 验收

从首领、小 Boss 和装备三个分类进入条目。用「哀木」「逐风灵杖」和「The Twins」搜索并核对首条结果，再从雾之母宝藏袋往返雾之母。检查公开站点可以在未登录环境访问。

再搜索「交叉封锁」跳到双子魔眼，核对招式分组和页内导航。搜索「鬼火三连」核对亮火顺序。用装备效果速查进入星尘双星仪，核对复制体伤害、栏位和难度限制。在首领目录确认夏已开放，雾诅将军仍为暂停开放。

从双子魔眼的第二个阶段切换语言，核对英文依然打开双子魔眼且阶段位置一致。英文版搜索 Amalgam Seed，再切回简体中文核对「融合之种子」。检查「余孽聚合体宝藏袋」的配对页面和两张实机图。

## 2026-12-03 数据与图片更新

当前托管源码位于本目录；公开地址为 https://summer-and-koi-wiki.sovojr.chatgpt.site 。

`runtime-items.json` 是隔离加载当前正式源码后导出的 420 个已注册物品，记录实际 Texture 路径、动画帧数和两种语言的名称与提示。`tools/WikiCatalogProbe.cs` 是导出入口：只复制到临时源码中，构建并在测试世界加载时设置 `BILINGUAL_ITEM_ROSTER` 为结果文本路径，同目录会生成 runtime-items.json。不要把探针加入正式模组源码。8 个未注册的旧物品仍保留历史条目并标为暂停开放。

更新物品时，运行 `./collect-items.ps1 -ModSource <当前源码目录> -RuntimeCatalog <新导出的 runtime-items.json> -HjsonDll <Hjson.dll>`。这会合并源码本地化与运行时目录，保留派生物品及运行时命名的装置。

复用原版贴图的物品使用安装目录里的 XNB，不能凭名称拿相似图代替。先运行 `./export-native-textures.ps1 -FnaDll <FNA.dll> -TerrariaContent <Terraria/Content> -Catalog ./runtime-items.json -Destination <临时导出目录>`，再运行上述 collect-portraits.py。原版图片按游戏的预乘透明度还原为 PNG；模组图片直接复制。动态图保留完整竖图集、帧矩形和游戏内帧时长，通过 CSS 逐帧播放，并支持减少动态效果设置。

当前新增的配方与说明集中在 item-updates.mjs，首领强化数据在 boss-balance.json，夏的现行镜厅招式在 mod-fights.txt。boss-balance.json 来自 `docs/art-source/vanilla-boss-balance/data/candidate-result-stats.csv` 的普通世界、单人、三种难度数据，不把额外人数或天顶世界的生命当成普通单人数值。

构建执行 `node build.mjs`，再执行 `node verify.mjs`。构建会拒绝任何缺图物品；验收会核对所有中英页面的本地资源与链接、PNG 尺寸、动画分帧，以及大炮、断肠、夏和世纪之花的关键数值。最近的检查结果保存在 verification.json。

中文标题与提示优先采用正式源码中已写好的中文本地化，运行时目录补齐继承类型与动态命名项；不要让运行时的英文回退值覆盖现有中文标题。
`wiki-item-names.json` 保存百科对缺少中文名称的旧条目的显示译名（当前为夏的花束与宝藏袋），不修改游戏内本地化。`*_ScreechCannon.hjson` 等自带完整 Mods 根节点的附加文件按完整路径读取，不把文件名误当成本地化前缀。

## 2026-12-10 装备分类页

新增「饰品分类」(accessory-catalog) 与「武器、弹药与盔甲分类」(weapon-catalog) 两个指南页，首页指南区和装备分类页顶部有入口。数据在 gear-catalog.json，由 tools/gear-catalog/ 从当前源码导出：`python3 scan.py <源码目录> gear.json`，再 `python3 classify.py gear.json gear-catalog.json`。classify.py 给每件饰品指定主分组和副标签；新饰品没分组时脚本会列在 unclassified 里。已有条目的物品自动链接，没有条目的新物品只显示名称。在挂载盘上构建如遇 EMFILE，先把目录复制到本地再 `node build.mjs`。


## 2026-12-10 当前目录维护

当前物品快照为 1.5.268，包含 631 个唯一注册名。`retired-content.json` 记录禁止回流的旧物品和条目；导出名称时使用 `ModItem.Name`，同一 CLR 类的不同动态物品不能合并。`collect-items.ps1` 仅发布实际注册的物品。导出后运行 `node tools/sync-runtime-catalog.mjs`，刷新分类提示并检查饰品分类覆盖；最后运行构建和验证。构建自动移除已失去条目的旧 HTML。

删除旧将军、停用武器和故事物品的页面、索引及分类。战斗攻略数据仍在页脚单独标注版本，不能把物品快照版本当成所有攻略已重验的证明。

## 2026-12-20 数据更新（1.5.479）

- 物品数据重新用无界面服务器导出（WikiDump 已补上快捷键表，带快捷键说明的物品不再报错；keylines.json 里这些物品的手写行已删除）。新增 Plantera 掉落与四门大炮共 8 件物品；BloomSprayer 沿用已发布的条目 ID item-unhallowed-blight。
- 首领数值表改为运行时实际生命，倍率列为实际生效的倍率（原始倍率超出 1 的部分保留 70%，再乘 0.85；攻击保留 50%；额外防御 ×0.7 后再 ×0.6），说明里补上「受到伤害 +12%」。
- 克苏鲁之眼条目改为始源之子嗣（要塞、月光、平静/狂暴、哨眼、柱子、月灯、招式）。
- 注意：已发布站点的 1.5.476 更新（下载页、新首领页、部分条目的手写补充）不在本目录的源文件里，只存在于 dist。本次用 tools/merge-476/m3.py 做三方合并：基准为仓库提交 fcb6f20，对方为线上，己方为本目录新构建；物品与分类页冲突处取新构建，其余页面取线上；post.py 是合并后的手工修正。dist 已同步为线上发布的内容。
