param(
    [Parameter(Mandatory)][string]$ModSource,
    [string]$RuntimeCatalog,
    [Parameter(Mandatory)][string]$HjsonDll
)
$ErrorActionPreference = 'Stop'
Add-Type -Path (Resolve-Path -LiteralPath $HjsonDll).Path

function Read-Localization($Value, [string]$Prefix, $Items) {
    foreach ($key in $Value.Keys) {
        $path = if ($Prefix) { "$Prefix.$key" } else { $key }
        $child = $Value[$key]
        if ($child -is [System.Collections.IDictionary]) {
            Read-Localization $child $path $Items
        } elseif ($path -cmatch '^(?:Mods\.SummerAndKoi\.)?(?:Items\.(?:[A-Za-z][A-Za-z0-9_]*\.)*|BossRelics\.)([A-Za-z][A-Za-z0-9_]*)\.(DisplayName|Tooltip)$' -and $child -is [string]) {
            $name, $field = $Matches[1], $Matches[2]
            if (-not $Items.ContainsKey($name)) { $Items[$name] = @{} }
            $previous = $Items[$name][$field]
            if ($child.Trim() -and $previous -and $previous -cne $child.Trim()) {
                # Keep the later, more specific localization file where a translation is overridden.
                Write-Verbose "$path overrides its previous translation"
            }
            if ($child.Trim()) { $Items[$name][$field] = $child.Trim() }
        }
    }
}

function Get-LocaleItems([string]$Locale) {
    $items = @{}
    $localeRoot = Join-Path $ModSource 'Localization'
    $files = Get-ChildItem -LiteralPath $localeRoot -Recurse -File -Filter "$Locale*.hjson" |
        Sort-Object @{ Expression = { $_.Name.Split('.').Count } }, FullName
    foreach ($file in $files) {
        $suffix = $file.BaseName -replace "^$Locale(?:_Mods\.SummerAndKoi)?\.?", ''
        if ($suffix.StartsWith('_')) { $suffix = '' }
        $data = [Hjson.HjsonValue]::Load($file.FullName).ToString([Hjson.Stringify]::Plain) |
            ConvertFrom-Json -AsHashtable
        Read-Localization $data $suffix $items
    }
    $items
}

$sourceTypes = @{}
$declarationPattern = '(?m)^[ \t]*(?<modifiers>(?:(?:public|internal|private|sealed|abstract|partial|static|new)\s+)*)class\s+(?<name>\w+)(?:<[^>{}\r\n]+>)?\s*(?:\([^{}\r\n]*\)\s*)?:\s*(?<base>[\w.]+)'
foreach ($file in Get-ChildItem -LiteralPath (Join-Path $ModSource 'Content') -Recurse -File -Filter '*.cs') {
    foreach ($declaration in [regex]::Matches((Get-Content -LiteralPath $file.FullName -Raw), $declarationPattern)) {
        $type = $declaration.Groups['name'].Value
        $sourceTypes[$type] = @{
            Base = $declaration.Groups['base'].Value.Split('.')[-1]
            Abstract = $declaration.Groups['modifiers'].Value -match '\babstract\b'
        }
    }
}

function Test-ItemType([string]$Name) {
    $visited = @{}
    while ($Name -ne 'ModItem') {
        if (-not $sourceTypes.ContainsKey($Name) -or $visited.ContainsKey($Name)) { return $false }
        $visited[$Name] = $true
        $Name = $sourceTypes[$Name].Base
    }
    return $true
}

function Get-PublicText([string]$Value) {
    if ($Value) {
        ($Value -split '\r?\n' |
            Where-Object { $_ -notmatch '\{\$|\{(?:\d+|[A-Za-z]+)(?:[:},])' } |
            ForEach-Object { $_.Trim() }) -join "`n"
    }
}

$zh = Get-LocaleItems 'zh-Hans'
$en = Get-LocaleItems 'en-US'
$results = foreach ($name in (($zh.Keys + $en.Keys) | Sort-Object -Unique)) {
    if (-not $sourceTypes.ContainsKey($name) -or $sourceTypes[$name].Abstract -or -not (Test-ItemType $name)) { continue }
    $title = Get-PublicText $zh[$name]?.DisplayName
    $english = Get-PublicText $en[$name]?.DisplayName
    if (-not $title) { $title = $english }
    if (-not $title) { continue }
    [ordered]@{ key = $name; title = $title; english = $english; tooltip = (Get-PublicText $zh[$name]?.Tooltip); englishTooltip = (Get-PublicText $en[$name]?.Tooltip) }
}
if ($RuntimeCatalog) {
    $runtime = Get-Content -LiteralPath $RuntimeCatalog -Raw | ConvertFrom-Json
    $merged = @{}
    $registered = @{}
    foreach ($item in $runtime) { $registered[$item.key] = $true }
    foreach ($item in $results) { if ($registered.ContainsKey($item.key)) { $merged[$item.key] = $item } }
    foreach ($item in $runtime) {
        $authored = $merged[$item.key]
        $merged[$item.key] = [ordered]@{
            key=$item.key
            title=$(if ($authored.title) { $authored.title } else { $item.title })
            english=$(if ($authored.english) { $authored.english } else { $item.english })
            tooltip=$(if ($authored.tooltip) { $authored.tooltip } else { $item.tooltip })
            englishTooltip=$(if ($authored.englishTooltip) { $authored.englishTooltip } else { $item.englishTooltip })
        }
    }
    $results = @($merged.Values | Sort-Object { $_.key })
    Copy-Item -LiteralPath $RuntimeCatalog -Destination (Join-Path $PSScriptRoot 'runtime-items.json') -Force
}
$wikiNames = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'wiki-item-names.json') -Raw | ConvertFrom-Json -AsHashtable
foreach ($item in $results) { if ($wikiNames.ContainsKey($item.key)) { $item.title = $wikiNames[$item.key] } }
if (@($results).Count -lt 100) { throw "Unexpectedly small item catalogue ($(@($results).Count))" }
$json = ($results | ConvertTo-Json -Depth 5 -AsArray) -replace '\r\n', [string][char]10
[IO.File]::WriteAllText((Join-Path $PSScriptRoot 'item-localization.json'), $json + [char]10)
"Exported $(@($results).Count) item translations from current mod source."
