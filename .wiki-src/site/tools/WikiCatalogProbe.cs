using System;
using System.IO;
using System.Linq;
using System.Text.Json;
using System.Text.Encodings.Web;
using Terraria;
using Terraria.ModLoader;
using Terraria.Localization;
using System.Collections.Generic;
namespace SummerAndKoi;
public sealed class WikiCatalogProbe : ModSystem {
 public override void PostWorldLoad() {
 var report=Environment.GetEnvironmentVariable("BILINGUAL_ITEM_ROSTER"); if(report==null)return;
 try {
 var original=Language.ActiveCulture;
 LanguageManager.Instance.SetLanguage(GameCulture.FromCultureName(GameCulture.CultureName.English));
 var english=Mod.GetContent<ModItem>().ToDictionary(i=>i.Type,i=>new[]{i.DisplayName.Value,i.Tooltip.Value});
 LanguageManager.Instance.SetLanguage(GameCulture.FromCultureName(GameCulture.CultureName.Chinese));
 var rows=Mod.GetContent<ModItem>().OrderBy(i=>i.Name).Select(i=>new {
 key=i.Name, classKey=i.GetType().Name, registeredName=i.Name, texture=i.Texture,
 title=i.DisplayName.Value,tooltip=i.Tooltip.Value,english=english[i.Type][0],englishTooltip=english[i.Type][1],
 frames=Main.itemAnimations[i.Type]?.FrameCount ?? 1,
 ticksPerFrame=Main.itemAnimations[i.Type]?.TicksPerFrame ?? 0,
 damage=i.Item.damage, defense=i.Item.defense, accessory=i.Item.accessory,
 summon=i.Item.sentry, ammo=i.Item.ammo, consumable=i.Item.consumable
 }).ToArray();
 File.WriteAllText(Path.Combine(Path.GetDirectoryName(report)!,"runtime-items.json"),JsonSerializer.Serialize(rows,new JsonSerializerOptions{WriteIndented=true,Encoder=JavaScriptEncoder.UnsafeRelaxedJsonEscaping}));
 LanguageManager.Instance.SetLanguage(original);
 File.WriteAllText(report,"PASS "+rows.Length+" registered item textures and animation records.");
 } catch(Exception e){File.WriteAllText(report,"FAIL "+e);}
 }
}
