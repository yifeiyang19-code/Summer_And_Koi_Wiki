# 从游戏运行时导出全部物品数据
1. 把 WikiDump.cs.txt 改名为 WikiDump.cs，临时放进模组副本的 Content 目录（不要放进正式源码），编译模组。
2. 用无界面服务器启动 tModLoader，约 40 秒后生成 dump_zh.json、dump_en.json（路径写在 WikiDump 里）。
3. python from_dump.py <dump 目录> <本仓库目录>，更新名称、提示、数值、配方、来源，并自动收录新物品。
4. python sync_art.py <dump 目录> <本仓库目录> <模组源码目录>（需要 pillow），把贴图换成游戏当前使用的。
5. node build.mjs，再 node verify.mjs。新武器和新饰品要先在 keylines.json 的 catalog 里指定分类。
keylines.json：需要快捷键的说明，以及不走掉落表的来源。accessory-families.json：同系列饰品分组。
