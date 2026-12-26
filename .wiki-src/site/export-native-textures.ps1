param([Parameter(Mandatory)][string]$FnaDll,[Parameter(Mandatory)][string]$TerrariaContent,[Parameter(Mandatory)][string]$Catalog,[Parameter(Mandatory)][string]$Destination)
$ErrorActionPreference='Stop'
Add-Type -Path $FnaDll
$assembly=[Reflection.Assembly]::LoadFrom($FnaDll)
$decoderType=$assembly.GetType('Microsoft.Xna.Framework.Content.LzxDecoder',$true)
New-Item -ItemType Directory -Force $Destination | Out-Null
$records=@()
foreach($texture in ((Get-Content $Catalog -Raw | ConvertFrom-Json).texture | Where-Object { $_ -like 'Terraria/*' } | Sort-Object -Unique)) {
 $inputFile=Join-Path $TerrariaContent (($texture -replace '^Terraria/','')+'.xnb')
 $inputStream=[IO.File]::OpenRead($inputFile)
 try {
  $reader=[IO.BinaryReader]::new($inputStream)
  $magic=[Text.Encoding]::ASCII.GetString($reader.ReadBytes(3)); if($magic -ne 'XNB'){throw "Invalid XNB $texture"}
  $platform=$reader.ReadByte();$version=$reader.ReadByte();$flags=$reader.ReadByte();$size=$reader.ReadInt32()
  $data=[IO.MemoryStream]::new()
  if($flags -band 128) {
   $expanded=$reader.ReadInt32()
   $decoder=[Activator]::CreateInstance($decoderType,[object[]]@([int]16))
   $method=$decoderType.GetMethod('Decompress',[Reflection.BindingFlags]'Public,NonPublic,Instance')
   while($inputStream.Position -lt $inputStream.Length) {
    $first=[int]$reader.ReadByte();$second=[int]$reader.ReadByte();$frame=32768
    if($first -eq 255){$frame=($second -shl 8) -bor $reader.ReadByte();$block=([int]$reader.ReadByte() -shl 8) -bor $reader.ReadByte()}
    else {$block=($first -shl 8) -bor $second}
    if($block -eq 0 -or $frame -eq 0){break}
    $end=$inputStream.Position+$block
    $result=$method.Invoke($decoder,[object[]]@($inputStream,[int]$block,$data,[int]$frame))
    if($result -ne 0){throw "LZX error $texture"}
    $inputStream.Position=$end
   }
   if($data.Length -ne $expanded){throw "Unexpected decoded size $texture"}
  } elseif($flags -band 64) {throw 'LZ4 is not supported'}
  else {$inputStream.CopyTo($data)}
  $data.Position=0;$decoded=[IO.BinaryReader]::new($data)
  $readers=$decoded.Read7BitEncodedInt()
  for($i=0;$i -lt $readers;$i++){ $type=$decoded.ReadString();$typeVersion=$decoded.ReadInt32() }
  $shared=$decoded.Read7BitEncodedInt();$primary=$decoded.Read7BitEncodedInt()
  $format=$decoded.ReadInt32();$width=$decoded.ReadInt32();$height=$decoded.ReadInt32();$mips=$decoded.ReadInt32();$length=$decoded.ReadInt32()
  if($format -ne 0 -or $length -ne $width*$height*4){throw "Unsupported texture format $texture ($format)"}
  $file=($texture.Split('/')[-1]+'.rgba')
  [IO.File]::WriteAllBytes((Join-Path $Destination $file),$decoded.ReadBytes($length))
  $records+=@{texture=$texture;file=$file;width=$width;height=$height}
 } finally {$inputStream.Dispose()}
}
$records | ConvertTo-Json -Depth 4 -AsArray | Set-Content (Join-Path $Destination 'textures.json')
"Exported $($records.Count) native item textures from installed game assets."
