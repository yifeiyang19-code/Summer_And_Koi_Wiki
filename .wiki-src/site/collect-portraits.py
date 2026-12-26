"""Copy existing game PNGs and publish the sprite frame rectangles used by the Wiki."""
import json
import re
import shutil
import struct
import argparse
import zlib
from collections import defaultdict
from pathlib import Path

root = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--source', type=Path, required=True)
parser.add_argument('--native', type=Path)
parser.add_argument('--art-root', type=Path)
parser.add_argument('--facility-only', action='store_true')
args = parser.parse_args()
if not args.facility_only and (args.native is None or args.art_root is None):
    parser.error('full export requires --native and --art-root')
source = args.source.resolve()
destination = root / 'dist/media/game'
destination.mkdir(parents=True, exist_ok=True)
manifest_path = root / 'portraits.json'
manifest = json.loads(manifest_path.read_text(encoding='utf-8-sig')) if args.facility_only else {}
item_art_overrides_path = root / 'item-art-overrides.json'
item_art_overrides = json.loads(item_art_overrides_path.read_text(encoding='utf-8-sig')) if item_art_overrides_path.is_file() else {}

def slug(value):
    value = re.sub(r'([A-Z]+)([A-Z][a-z])', r'\1-\2', value)
    return re.sub(r'([a-z\d])([A-Z])', r'\1-\2', value).lower()

def dimensions(image):
    with image.open('rb') as stream:
        return struct.unpack('>II', stream.read(24)[16:24])

def add(entry, image, frame=None, medal=False, preview=False, animation=None):
    if entry in item_art_overrides:
        image = root / item_art_overrides[entry]['file']
    if not image.is_file():
        raise FileNotFoundError(image)
    width, height = dimensions(image)
    if frame:
        x, y, w, h = frame
        assert x >= 0 and y >= 0 and w > 0 and h > 0 and x + w <= width and y + h <= height, (entry, frame, (width, height))
    output = entry + '.png'
    shutil.copyfile(image, destination / output)
    manifest[entry] = {'file': 'game/' + output, 'size': [width, height]}
    if frame:
        manifest[entry]['frame'] = frame
    if animation:
        manifest[entry]['animation'] = animation
    if medal:
        manifest[entry]['medal'] = True
    if preview:
        manifest[entry]['preview'] = True

for key, count in [('GraftedHound', 56), ('AcidFloat', 32), ('VatEscapee', 40),
                   ('SporeStitch', 32), ('BunkerScavenger', 32), ('BunkerWallTurret', 32)]:
    image = source / 'Assets/FacilityEnemies' / (key + '.png')
    width, height = dimensions(image)
    if width != 96 or height != 96 * count:
        raise ValueError(f'{key}: unexpected facility sprite dimensions {(width, height)}')
    add('enemy-' + slug(key), image, (0, 0, 96, 96))

if args.facility_only:
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    raise SystemExit(0)

encounters = source / 'Content/StoryEncounters'
for spec, directory, mode in [('FogArt.cs', 'BlackMistTide', 'strip'),
                               ('ParadeArt.cs', 'NightParade', 'strip'),
                               ('ContainmentArt.cs', 'ContainmentBreach', 'size')]:
    data = (encounters / spec).read_text(encoding='utf-8-sig')
    for creature, asset, frame_count, first, second in re.findall(
            r'Creature\.(\w+) => new\("(\w+)", (\d+), (\d+), (\d+)', data):
        image = source / 'Assets' / directory / (asset + '.png')
        width, height = dimensions(image)
        entry = {'FogMother': 'fog-mother', 'ContainmentDirector': 'containment-director'}.get(creature, 'enemy-' + slug(creature))
        if creature == 'ContainmentDirector':
            w, h = 288, 200
            frame = (w * (11 % 6), h * (11 // 6), w, h)
        elif mode == 'size':
            frame = (0, 0, int(first), int(second))
        else:
            frames = int(frame_count)
            if height % frames:
                continue
            frame = (0, 0, width, height // frames)
        add(entry, image, frame)

add('parade-chief', args.art_root / 'night-parade/chief-preview.png', preview=True)

for key, frame_count in [('AcidVatEel', 27), ('LabSurveyDrone', 23)]:
    image = source / 'Assets/MishmashedSwampdile' / (key + '.png')
    width, height = dimensions(image)
    assert height % frame_count == 0
    add('enemy-' + slug(key), image, (0, 0, width, height // frame_count))

for key in ('LostShrineSoul', 'LanternKeeperSoul', 'CherryboundSoul', 'EchoShrineSoul',
            'MaskedWraith', 'WishboundSoul', 'UnreturningSoul'):
    add('enemy-' + slug(key), source / 'Assets/ShrineSouls' / (key + '.png'))

medals = {
    'digger': 'TarDigger', 'shape-of-voices': 'ShapeOfVoices', 'amalgamation': 'Amalgam',
    'summer': 'Summer', 'king-slime': 'KingSlime',
    'eye-of-cthulhu': 'EyeOfCthulhu', 'eater-of-worlds': 'EaterOfWorlds',
    'brain-of-cthulhu': 'BrainOfCthulhu', 'queen-bee': 'QueenBee', 'skeletron': 'Skeletron',
    'deerclops': 'Deerclops', 'wall-of-flesh': 'WallOfFlesh', 'queen-slime': 'QueenSlime',
    'plantera': 'Plantera', 'golem': 'Golem', 'duke-fishron': 'DukeFishron',
    'empress-of-light': 'EmpressOfLight', 'moon-lord': 'MoonLord', 'lunatic-cultist': 'LunaticCultist',
    'mechdusa': 'Mechdusa', 'dark-mage': 'DarkMage', 'ogre': 'Ogre', 'betsy': 'Betsy',
    'flying-dutchman': 'FlyingDutchman', 'martian-saucer': 'MartianSaucer',
    'mourning-wood': 'MourningWood', 'pumpking': 'Pumpking', 'everscream': 'Everscream',
    'santa-tank': 'SantaNK1', 'ice-queen': 'IceQueen', 'solar-pillar': 'SolarPillar',
    'vortex-pillar': 'VortexPillar', 'nebula-pillar': 'NebulaPillar', 'stardust-pillar': 'StardustPillar',
}
for entry, key in medals.items():
    add(entry, source / 'Assets/BossMedals' / (key + 'Medal.png'), medal=True)

explicit_items = {
    'AmalgamSeed': ('Assets/Amalgamation/item/AmalgamSeed.png', None),
    'DiggerSummon': ('Content/Digger/DiggerSummon.png', (0, 0, 48, 56)),
    'ParadeChiefVictoryBag': ('Assets/BossMedals/Bags/ParadeChiefVictoryBag.png', None),
    'FogMotherVictoryBag': ('Assets/BossMedals/Bags/FogMotherVictoryBag.png', None),
    'ContainmentDirectorVictoryBag': ('Assets/BossMedals/Bags/ContainmentDirectorVictoryBag.png', None),
}
items = json.loads((root / 'item-localization.json').read_text(encoding='utf-8-sig'))
candidates = defaultdict(list)
for parent in ('Assets', 'Content'):
    for file in (source / parent).rglob('*.png'):
        candidates[file.stem].append(file)
runtime = {item['key']: item for item in json.loads((root / 'runtime-items.json').read_text(encoding='utf-8-sig'))}
native = {}
for texture in json.loads((args.native / 'textures.json').read_text(encoding='utf-8-sig')):
    pixels = bytearray((args.native / texture['file']).read_bytes())
    width, height = texture['width'], texture['height']
    for offset in range(0, len(pixels), 4):
        alpha = pixels[offset + 3]
        if 0 < alpha < 255:
            for channel in range(3):
                pixels[offset + channel] = min(255, round(pixels[offset + channel] * 255 / alpha))
    def chunk(kind, data):
        return struct.pack('>I', len(data)) + kind + data + struct.pack('>I', zlib.crc32(kind + data) & 0xffffffff)
    scanlines = b''.join(b'\0' + pixels[row * width * 4:(row + 1) * width * 4] for row in range(height))
    output = args.native / (Path(texture['file']).stem + '.png')
    output.write_bytes(b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', width, height, 8, 6, 0, 0, 0)) + chunk(b'IDAT', zlib.compress(scanlines)) + chunk(b'IEND', b''))
    native[texture['texture']] = output

missing = []
for item in items:
    name = item['key']
    entry = 'shrine-return' if name == 'ShrineGateCharm' else slug(name) if name in {'SoulflameSachet', 'CherrySpiritKnot'} else 'item-' + slug(name)
    actual = runtime.get(name)
    if actual:
        texture = actual['texture']
        image = source / (texture.removeprefix('SummerAndKoi/') + '.png') if texture.startswith('SummerAndKoi/') else native[texture]
        width, height = dimensions(image)
        frames = actual['frames']
        if height % frames:
            raise ValueError(f'{name}: texture height {height} is not divisible by {frames} frames')
        frame = (0, 0, width, height // frames) if frames > 1 else None
        animation = {'frames': frames, 'ticksPerFrame': actual['ticksPerFrame']} if frames > 1 else None
        add(entry, image, frame, animation=animation)
    elif name in explicit_items:
        path, frame = explicit_items[name]
        add(entry, source / path, frame)
    elif len(candidates[name]) == 1:
        add(entry, candidates[name][0])
    else:
        missing.append(name)

manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(f'Copied {len(manifest)} game images; {len(missing)} unresolved item textures: {missing}')
if missing:
    raise SystemExit(1)
