using System; using System.Collections.Generic; using System.IO; using System.Linq; using System.Text.Json; using System.Threading;
using Terraria; using Terraria.ID; using Terraria.Localization; using Terraria.ModLoader; using Terraria.GameContent.ItemDropRules;
namespace WikiDump;
public sealed class WikiDumpSystem : ModSystem {
  static readonly string Out = Environment.GetEnvironmentVariable("WIKIDUMP_OUT") ?? "/tmp";
  static bool started;
  public override void PostSetupRecipes() { if (started) return; started = true; new Thread(() => { Thread.Sleep(15000); try { Go(); } catch (Exception e) { File.WriteAllText(Path.Combine(Out, "dump.err"), e.ToString()); } }) { IsBackground = true }.Start(); }
  static string K(int t) => t < ItemID.Count ? ItemID.Search.GetName(t) : (ItemLoader.GetItem(t).Mod.Name == "SummerAndKoi" ? ItemLoader.GetItem(t).Name : ItemLoader.GetItem(t).FullName);
  static void Keys() {
    try {
      var f = typeof(KeybindLoader).GetField("modKeybinds", System.Reflection.BindingFlags.NonPublic | System.Reflection.BindingFlags.Static);
      var dict = f?.GetValue(null) as System.Collections.IDictionary;
      var prof = Terraria.GameInput.PlayerInput.CurrentProfile;
      var names = new List<string>();
      if (dict != null) foreach (var k in dict.Keys) names.Add(k.ToString());
      File.WriteAllText(Path.Combine(Out, "keys.txt"), (dict == null ? "nodict " : "") + (prof == null ? "noprof " : "") + string.Join("\n", names));
      if (prof == null || dict == null) return;
      foreach (var mode in prof.InputModes.Values) foreach (var n in names) if (!mode.KeyStatus.ContainsKey(n)) mode.KeyStatus[n] = new List<string>();
    } catch (Exception e) { File.WriteAllText(Path.Combine(Out, "keys.err"), e.ToString()); }
  }
  static void Go() { Keys();
    foreach (var (lang, f) in new[] { (GameCulture.CultureName.Chinese, "zh"), (GameCulture.CultureName.English, "en") }) {
      LanguageManager.Instance.SetLanguage(GameCulture.FromCultureName(lang)); Thread.Sleep(6000); Terraria.UI.ItemTooltip.InvalidateTooltips();
      var items = new Dictionary<string, object>(); var names = new Dictionary<string, string>();
      for (int t = 1; t < ItemLoader.ItemCount; t++) {
        names[K(t)] = Lang.GetItemNameValue(t);
        if (t < ItemID.Count || ItemLoader.GetItem(t).Mod.Name != "SummerAndKoi") continue;
        var it = new Item(); it.SetDefaults(t); var lines = new List<string[]>(); string err = null; var baseTip = new List<string>();
        for (int i = 0; i < it.ToolTip.Lines; i++) baseTip.Add(it.ToolTip.GetLine(i));
        var tl = new List<TooltipLine> { new(ModLoader.GetMod("SummerAndKoi"), "ItemName", it.Name) };
        for (int i = 0; i < baseTip.Count; i++) tl.Add(new(ModLoader.GetMod("SummerAndKoi"), "Tooltip" + i, baseTip[i]));
        try { it.ModItem.ModifyTooltips(tl); } catch (Exception e) { err = e.GetType().Name + " " + e.StackTrace?.Split('\n')[0]; }
        try { foreach (var g in ModLoader.GetMod("SummerAndKoi").GetContent<GlobalItem>()) if (g.AppliesToEntity(it, true)) { try { g.ModifyTooltips(it, tl); } catch (Exception e) { err += " | " + g.Name + " " + e.GetType().Name; } } } catch (Exception e) { err += " || " + e.Message; }
        items[K(t)] = new { type = t, name = it.Name, cls = it.ModItem.GetType().FullName, tip = baseTip, lines = tl.Select(l => new[] { l.Name, l.Text }).ToList(), err, it.accessory, it.value, it.rare, rarity = it.rare >= ItemRarityID.Count ? RarityLoader.GetRarity(it.rare)?.Name : null, it.expert, it.master, it.defense, it.damage, it.useTime, it.mana, it.crit, it.knockBack, it.ammo, it.headSlot, it.bodySlot, it.legSlot, it.createTile, it.createWall, it.maxStack, it.consumable, it.shopCustomPrice, dt = it.DamageType?.Name, tex = it.ModItem.Texture, frames = Main.itemAnimations[t]?.FrameCount ?? 1, ticks = (Main.itemAnimations[t] as Terraria.DataStructures.DrawAnimationVertical)?.TicksPerFrame ?? 0, it.width, it.height, it.channel, it.shoot, it.sentry };
      }
      var rec = new List<object>();
      for (int i = 0; i < Recipe.numRecipes; i++) { var r = Main.recipe[i]; if (r.Disabled) continue;
        bool mine = r.Mod?.Name == "SummerAndKoi" || r.createItem.type >= ItemID.Count || r.requiredItem.Any(x => x.type >= ItemID.Count); if (!mine) continue;
        rec.Add(new { res = K(r.createItem.type), n = r.createItem.stack, ing = r.requiredItem.Select(x => new object[] { K(x.type), x.stack, x.Name, r.ProcessGroupsForText(x.type, out var gt) ? gt : null }).ToList(), tile = r.requiredTile.Select(x => x < TileID.Count ? TileID.Search.GetName(x) : TileLoader.GetTile(x).Name).ToList(), tileN = r.requiredTile.Select(x => { try { return Lang.GetMapObjectName(Terraria.Map.MapHelper.TileToLookup(x, Recipe.GetRequiredTileStyle(x))); } catch { return null; } }).ToList(), cond = r.Conditions.Select(c => c.Description.Value).ToList() }); }
      var drops = new List<object>(); 
      for (int n = NPCID.NegativeIDCount + 1; n < NPCLoader.NPCCount; n++) { if (n == 0) continue; try { var rs = Main.ItemDropsDB.GetRulesForNPCID(n, false); var l = new List<DropRateInfo>(); var fd = new DropRateInfoChainFeed(1f); foreach (var r in rs) r.ReportDroprates(l, fd); foreach (var d in l) if (d.itemId >= ItemID.Count) drops.Add(new { src = "npc", key = n < NPCID.Count ? NPCID.Search.GetName(n) : NPCLoader.GetNPC(n).Name, name = Lang.GetNPCNameValue(n), item = K(d.itemId), d.stackMin, d.stackMax, rate = d.dropRate, cond = d.conditions?.Select(c => c.GetConditionDescription()).ToList(), condT = d.conditions?.Select(c => c.GetType().Name).ToList() }); } catch { } }
      for (int n = 1; n < ItemLoader.ItemCount; n++) { try { var rs = Main.ItemDropsDB.GetRulesForItemID(n); var l = new List<DropRateInfo>(); var fd = new DropRateInfoChainFeed(1f); foreach (var r in rs) r.ReportDroprates(l, fd); foreach (var d in l) if (d.itemId >= ItemID.Count) drops.Add(new { src = "item", key = K(n), name = Lang.GetItemNameValue(n), item = K(d.itemId), d.stackMin, d.stackMax, rate = d.dropRate, cond = d.conditions?.Select(c => c.GetConditionDescription()).ToList(), condT = d.conditions?.Select(c => c.GetType().Name).ToList() }); } catch { } }
      var ex = new List<string[]>();
      var accs = Enumerable.Range(ItemID.Count, ItemLoader.ItemCount - ItemID.Count).Where(t => ItemLoader.GetItem(t).Mod.Name == "SummerAndKoi").Select(t => { var x = new Item(); x.SetDefaults(t); return x; }).Where(x => x.accessory && x.createTile < 0).ToList();
      var van = Enumerable.Range(1, ItemID.Count - 1).Select(t => { var x = new Item(); x.SetDefaults(t); return x; }).Where(x => x.accessory && x.createTile < 0).ToList();
      for (int a = 0; a < accs.Count; a++) { for (int b = a + 1; b < accs.Count; b++) { try { if (!accs[a].ModItem.CanAccessoryBeEquippedWith(accs[a], accs[b], Main.player[0]) || !accs[b].ModItem.CanAccessoryBeEquippedWith(accs[a], accs[b], Main.player[0])) ex.Add(new[] { K(accs[a].type), K(accs[b].type) }); } catch { } }
        foreach (var v in van) try { if (!accs[a].ModItem.CanAccessoryBeEquippedWith(accs[a], v, Main.player[0])) ex.Add(new[] { K(accs[a].type), K(v.type) }); } catch { } }
      var shops = new List<object>();
      foreach (var s in NPCShopDatabase.AllShops) foreach (var e in s.ActiveEntries) if (e.Item.type >= ItemID.Count) shops.Add(new { npc = s.NpcType < NPCID.Count ? NPCID.Search.GetName(s.NpcType) : NPCLoader.GetNPC(s.NpcType).Name, name = Lang.GetNPCNameValue(s.NpcType), shop = s.Name, item = K(e.Item.type), price = e.Item.shopCustomPrice ?? e.Item.value, cur = e.Item.shopSpecialCurrency, cond = e.Conditions.Select(c => c.Description.Value).ToList() });
      File.WriteAllText(Path.Combine(Out, "dump_" + f + ".json"), JsonSerializer.Serialize(new { items, names, rec, drops, shops, ex }, new JsonSerializerOptions { Encoder = System.Text.Encodings.Web.JavaScriptEncoder.UnsafeRelaxedJsonEscaping, IncludeFields = true }));
    }
    File.WriteAllText(Path.Combine(Out, "dump.ok"), "1");
  }
}
