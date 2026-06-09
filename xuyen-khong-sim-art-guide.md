# Xuyên Không Sim — SVG Art Style Guide

---

## 1. Design Philosophy

### Core Identity
The visual identity blends **anime/gacha aesthetics** with **Vietnamese cultural color symbolism**. Every SVG asset should feel vibrant, expressive, and immediately recognizable as part of the "Xuyên Không" universe. The art is clean, vector-first, and performance-optimized for web rendering.

### Guiding Principles
- **Cel-shaded flatness:** Hard-edged shadows, minimal gradients — anime's signature look
- **Silhouette readability:** Every character and icon must be identifiable from its outline alone
- **Consistent line hierarchy:** Thicker outer strokes, thinner interior details
- **Cultural fusion:** Vietnamese red/gold accents woven into a modern anime framework
- **Performance-first:** Minimal path nodes, optimized SVGs, hardware-accelerated animations

---

## 2. Master Color Palette

### 2.1. Brand Colors (Global UI)

| Name               | Hex       | Usage                                      |
|--------------------|-----------|---------------------------------------------|
| **Crimson Red**    | `#E63946` | Primary accent, CTAs, important highlights  |
| **Royal Gold**     | `#FFB703` | Secondary accent, rarities, rewards, titles |
| **Deep Indigo**    | `#1A1B3A` | Primary background, dark surfaces           |
| **Midnight Purple**| `#2D1B69` | Secondary background, panels, cards         |
| **Starlight White**| `#F1FAEE` | Primary text, light elements                |
| **Mist Gray**      | `#A8DADC` | Secondary text, subtle UI elements          |
| **Void Black**     | `#0D0D12` | Deepest background, battle screen BG        |

### 2.2. Semantic Colors

| Name               | Hex       | Usage                                      | Notes                                |
|--------------------|-----------|--------------------------------------------|--------------------------------------|
| **HP Green**       | `#06D6A0` | Health bar (high HP > 60%)                 |                                      |
| **HP Yellow**      | `#FFD166` | Health bar (mid HP 30-60%)                 |                                      |
| **HP Red**         | `#EF476F` | Health bar (low HP < 30%)                  | **Only** red used for HP displays    |
| **Buff Blue**      | `#4CC9F0` | Positive status effects, healing           |                                      |
| **Debuff Purple**  | `#9B5DE5` | Negative status effects, curses            |                                      |
| **Power Orange**   | `#F77F00` | Combat power (chiến lực) displays          |                                      |
| **Mental Cyan**    | `#00B4D8` | Mental/sanity (tinh thần) stat             |                                      |
| **Stamina Lime**   | `#B5E48C` | Stamina/physical energy (thể lực)          |                                      |

### 2.3. Red Palette (Disambiguation)

To avoid confusion between multiple reds in the palette:

| Name              | Hex       | **Exclusively Used For**                   |
|-------------------|-----------|--------------------------------------------|
| **Crimson Red**   | `#E63946` | Primary CTAs, critical UI highlights, notification badges |
| **HP Red**        | `#EF476F` | HP bar when health is critical (< 30%)     |
| **Lucky Red**     | `#DC2626` | Vietnamese cultural events, festival items, Loki's pendant gem |
| **Battle Red**    | `#B91C1C` | Combat/enemy accents, world illustrations that need a "danger" accent (Zombie, Cao Võ, Wuxia) |

**Rule:** Never use more than 2 reds in the same visual element. Prefer `Crimson Red` for UI and `Battle Red` for illustrations.

> **Note:** `Battle Red` (#B91C1C) is an illustration-scope color used only in world card SVGs and character art. It does not appear in UI components, stat displays, or interactive elements — use `Crimson Red` (#E63946) for those.

### 2.4. Gold Palette (Disambiguation)

| Name              | Hex       | **Exclusively Used For**                   |
|-------------------|-----------|--------------------------------------------|
| **Royal Gold**    | `#FFB703` | Primary brand accent — titles, stat values, hover highlights |
| **Rarity Gold**   | `#FFD700` | S-tier rarity border/gradient (always paired with `#FF6B35` orange) |
| **Premium Gold**  | `#F59E0B` | Crown icons, premium shop, VIP indicators  |

**Rule:** `Royal Gold` is the default gold for all UI. Only use `Rarity Gold` for S-tier cards. Only use `Premium Gold` for premium/monetization contexts.

### 2.3. Rarity Tier Colors

| Tier  | Hex       | Gradient (Primary → Secondary)             | Visual Treatment                    |
|-------|-----------|--------------------------------------------|-------------------------------------|
| **S** | `#FFD700` | `#FFD700` → `#FF6B35` (Gold → Orange)     | Gold border, particle shimmer       |
| **A** | `#9B5DE5` | `#9B5DE5` → `#F15BB5` (Purple → Pink)     | Purple glow, pulse animation        |
| **B** | `#4CC9F0` | `#4CC9F0` → `#4361EE` (Cyan → Blue)       | Blue border, subtle shimmer         |
| **C** | `#A8DADC` | `#A8DADC` → `#89B0AE` (Mist → Sage)       | Gray border, no animation           |

### 2.5. Vietnamese Cultural Accent Colors

| Name               | Hex       | Cultural Meaning                           | Usage                              |
|--------------------|-----------|--------------------------------------------|-------------------------------------|
| **Lucky Red**      | `#DC2626` | Luck, happiness, celebration               | Festival events, special items, Loki's pendant |
| **Premium Gold**   | `#F59E0B` | Royalty, wealth, nobility                  | Crown icons, premium UI, titles     |
| **Lotus Pink**     | `#EC4899` | Purity, beauty, the lotus flower           | Romance paths, beauty-related items |
| **Dragon Green**   | `#059669` | Growth, harmony, nature                    | Nature worlds, healing abilities    |
| **Silk Purple**    | `#7C3AED` | Luxury, mystery, nostalgia                 | Mystery events, hidden paths        |

---

## 3. Typography

### 3.1. Font Stack

| Role             | Font                        | Weight     | Fallbacks                            |
|-----------------|-----------------------------|------------|--------------------------------------|
| **Headings**     | "Be Vietnam Pro"            | 700 (Bold) | "Inter", sans-serif                  |
| **Body Text**    | "Be Vietnam Pro"            | 400 (Regular) | "Noto Sans Vietnamese", sans-serif |
| **Monospace/Stats** | "JetBrains Mono"        | 500        | "Fira Code", monospace               |
| **Display/Title** | "Be Vietnam Pro"           | 900 (Black)| Custom SVG for logo                  |

### 3.2. Type Scale

| Element          | Size (px) | Line Height | Letter Spacing | Color            |
|-----------------|-----------|-------------|----------------|------------------|
| Game Title       | 48–72     | 1.1         | -0.02em        | Royal Gold       |
| Screen Heading   | 32–40     | 1.2         | -0.01em        | Starlight White  |
| Card Title       | 20–24     | 1.3         | 0              | Starlight White  |
| Body Story Text  | 16–18     | 1.6         | 0              | Starlight White  |
| Stat Labels      | 12–14     | 1.4         | 0.05em         | Mist Gray        |
| Stat Values      | 14–18     | 1.2         | 0              | Royal Gold       |
| Consequence Text | 13–15     | 1.4         | 0              | Mist Gray (italic)|

---

## 4. Character Design Language

### 4.1. Loki (Player Character)

#### Base Portrait Specifications
- **Artboard:** 512×512px (export at 256×256 for UI, 512×512 for battle)
- **Style:** Anime semi-realistic, 7.5 head-height proportions
- **Pose:** ¾ view, facing slightly left, confident expression
- **Expression default:** Slight smirk (rational, self-assured)

#### Visual Identity
| Feature         | Specification                                          |
|----------------|--------------------------------------------------------|
| **Hair**        | Black with subtle dark blue highlights, medium length, slightly windswept |
| **Eyes**        | Sharp, angular — deep indigo (`#1A1B3A`) with gold flecks (`#FFB703`)  |
| **Skin**        | Warm light tone (`#F5D6BA` base, `#E8C4A0` shadow)    |
| **Build**       | Lean athletic (martial artist physique), broad shoulders |
| **Default Outfit** | Modern dark jacket (deep indigo) over black shirt, combat boots |
| **Signature Accessory** | Silver pendant with a small red gem (lucky red accent) |

#### Line Weight System (Loki)
| Layer              | Stroke Width | Color           |
|-------------------|-------------|-----------------|
| Outer silhouette   | 3px         | `#0D0D12`       |
| Hair major shapes  | 2.5px       | `#0D0D12`       |
| Facial features    | 1.5px       | `#0D0D12`       |
| Clothing details   | 1.5px       | `#0D0D12`       |
| Fine details       | 1px         | `#1A1B3A`       |

#### Expression Variants (SVG)
| Expression     | Use Case                          | Key Changes                              |
|---------------|-----------------------------------|------------------------------------------|
| **Confident** | Default, exploration              | Slight smirk, relaxed eyes               |
| **Determined**| Combat, important choices         | Focused eyes, firm mouth, brow furrowed  |
| **Danger**    | Low HP, death scenes              | Wide eyes, blood mark, gritted teeth     |
| **Power Up**  | Ability activation                | Glowing eyes (gold), hair floating       |
| **Injured**   | Post-combat, debuff active        | Closed eye, wound marks, hunched pose    |

### 4.2. Character Portrait System

All characters (Loki, NPCs, enemies) share a **common template system**:

#### Portrait Template Layers (bottom to top)
```
1. Background circle/frame (rarity-colored gradient)
2. Body silhouette (base pose)
3. Base color fills (skin, hair, clothing)
4. Shadow layer (hard-edged, 2-tone cel shading)
5. Highlight layer (minimal, top-light)
6. Line art (stroke layer)
7. Detail overlay (accessories, effects, glow)
```

#### Character Archetype Shape Language

| Archetype        | Silhouette Shape     | Color Bias          | Example Use               |
|-----------------|---------------------|---------------------|---------------------------|
| **Warrior/DPS**  | Triangle (broad top, narrow waist) | Red, Orange      | Combat enemies, allies    |
| **Mage/Scholar** | Diamond (wide middle) | Purple, Blue       | Cultivation masters       |
| **Support/Heal** | Circle (soft, round)  | Green, Cyan        | Healers, allies           |
| **Assassin**     | Inverted triangle    | Dark Purple, Black | Rogue enemies, Loki alt   |
| **Tank/Defender**| Rectangle (solid, wide)| Gray, Brown       | Guards, bosses            |
| **Boss/Entity**  | Complex/irregular    | Theme-specific     | Major antagonists         |

#### NPC/Enemy Placeholder System
Since enemies and NPCs are AI-generated, we need a **modular template system**:

1. **Base body templates** (5 archetypes × 2 genders = 10 base SVGs)
2. **Face overlay pack** (10 eye styles, 5 mouth styles, 5 nose styles)
3. **Hair overlay pack** (15 hairstyles — mix of short/long/spiky/flowing)
4. **Clothing overlay pack** (20 outfit sets — martial, robes, modern, armor, sci-fi)
5. **Weapon overlay pack** (15 weapon silhouettes — sword, staff, gun, etc.)
6. **Effect overlay pack** (10 glow/aura effects — fire, ice, shadow, holy, etc.)

**Assembly:** Combine base + face + hair + clothing + weapon + effect → unique character
**File naming:** `chr_[archetype]_[gender]_[variant].svg`

### 4.3. Chibi Variant (Side Panel / Mini Portraits)
- **Artboard:** 128×128px
- **Style:** Super-deformed (4 head-height proportions)
- **Usage:** Floating stat panel, inventory, dialogue boxes
- **Key trait:** Oversized head, tiny body, exaggerated expression
- **Loki chibi:** Black hair + gold-flecked eyes + red pendant = instantly recognizable

---

## 5. World Illustration Themes

Each of the 15 worlds has a unique **color story**, **motif set**, and **illustration style** while maintaining the overall anime aesthetic.

### 5.1. Tu Tiên (Cultivation / Xianxia)

| Attribute       | Specification                                           |
|----------------|---------------------------------------------------------|
| **Primary BG**  | `#0F0C29` → `#302B63` → `#24243E` (deep space gradient) |
| **Accent**      | Jade Green `#00C9A7`, Spiritual Gold `#FFD700`         |
| **Motifs**      | Floating mountains, jade clouds, qi energy spirals, lotus thrones |
| **Illustration**| Misty peaks with cascading waterfalls, glowing cultivation formations on ground, ethereal qi particles floating |
| **Line style**  | Flowing, organic curves — no sharp angles              |
| **Atmosphere**  | Serene, mystical, vast                                  |
| **Card BG**     | Mountain silhouette with aurora-like qi rivers          |

### 5.2. Anime Shounen (Naruto-style)

| Attribute       | Specification                                           |
|----------------|---------------------------------------------------------|
| **Primary BG**  | `#1A1A2E` → `#16213E` → `#0F3460` (deep navy)         |
| **Accent**      | Flame Orange `#FF6B35`, Lightning Yellow `#FFD166`     |
| **Motifs**      | Konoha-style village rooftops,Training grounds, elemental symbols |
| **Illustration**| Village with pagoda-style buildings, training forest, elemental energy crackling |
| **Line style**  | Dynamic, angular — action-oriented                      |
| **Atmosphere**  | Energetic, youthful, adventurous                        |
| **Card BG**     | Village silhouette with swirling chakra in sky          |

### 5.3. Anime Sinh Tồn (SAO-style)

| Attribute       | Specification                                           |
|----------------|---------------------------------------------------------|
| **Primary BG**  | `#0D1117` → `#1B2838` → `#2D4059` (digital dark)      |
| **Accent**      | Neon Cyan `#00F5FF`, Digital Blue `#4361EE`            |
| **Motifs**      | Floating digital castles, HP bars in sky, data particles |
| **Illustration**| Aincrad-style floating fortress with digital grid overlay, glowing UI elements in the air |
| **Line style**  | Geometric, clean, tech-inspired                          |
| **Atmosphere**  | High-stakes, digital, competitive                        |
| **Card BG**     | Floating castle with hex grid overlay                    |

### 5.4. Manhwa Hành Động (Solo Leveling-style)

| Attribute       | Specification                                           |
|----------------|---------------------------------------------------------|
| **Primary BG**  | `#0A0A0A` → `#1A1A2E` → `#2D1B69` (shadow-dark)       |
| **Accent**      | Shadow Purple `#7B2FBE`, Blood Red `#DC2626`           |
| **Motifs**      | Gate portals (glowing red/orange), shadow soldiers, dungeons |
| **Illustration**| Massive gate portal with ominous red glow, shadow army silhouettes, dungeon entrance |
| **Line style**  | Bold, heavy strokes — high contrast                     |
| **Atmosphere**  | Dark, intense, power-fantasy                             |
| **Card BG**     | Gate portal with purple mist emanating                   |

### 5.5. Đô Thị Hiện Đại (Modern Urban Superpowers)

| Attribute       | Specification                                           |
|----------------|---------------------------------------------------------|
| **Primary BG**  | `#1A1A2E` → `#2D2D44` → `#4A4A6A` (urban night)       |
| **Accent**      | Neon Pink `#F72585`, Electric Blue `#4CC9F0`           |
| **Motifs**      | City skyline, neon signs, power aura in urban setting   |
| **Illustration**| Night cityscape with glowing windows, superhero silhouette on rooftop, neon reflections on wet streets |
| **Line style**  | Clean, modern, architectural                             |
| **Atmosphere**  | Gritty, urban, hidden power                              |
| **Card BG**     | City skyline at night with power lightning               |

### 5.6. Cao Võ (Martial Arts World)

| Attribute       | Specification                                           |
|----------------|---------------------------------------------------------|
| **Primary BG**  | `#1A0F00` → `#3D1C02` → `#5C3317` (earth tones)       |
| **Accent**      | Bronze `#CD7F32`, Blood Crimson `#B91C1C`              |
| **Motifs**      | Dojo/training halls, bamboo forests, martial stances    |
| **Illustration**| Bamboo forest clearing with martial arts arena, training dummies, weapon racks |
| **Line style**  | Strong, grounded — earthy and solid                     |
| **Atmosphere**  | Disciplined, honorable, fierce                           |
| **Card BG**     | Bamboo silhouette with martial figure in stance          |

### 5.7. Zombie Apocalypse

| Attribute       | Specification                                           |
|----------------|---------------------------------------------------------|
| **Primary BG**  | `#0A0A0A` → `#1A2F1A` → `#2D4A2D` (decay green-black) |
| **Accent**      | Toxic Green `#39FF14`, Blood Red `#B91C1C`             |
| **Motifs**      | Ruined buildings, barbed wire, zombie silhouettes, biohazard symbols |
| **Illustration**| Post-apocalyptic cityscape with overgrown vegetation, destroyed vehicles, shambling figures in mist |
| **Line style**  | Rough, distressed — worn and damaged                    |
| **Atmosphere**  | Desperate, survivalist, tense                            |
| **Card BG**     | Ruined skyline with toxic green fog                      |

### 5.8. One Piece-style Pirates

| Attribute       | Specification                                           |
|----------------|---------------------------------------------------------|
| **Primary BG**  | `#001F54` → `#003566` → `#006D77` (ocean blue)        |
| **Accent**      | Sunset Orange `#FF6B35`, Treasure Gold `#FFD703`       |
| **Motifs**      | Jolly Rogers, ships, tropical islands, treasure chests  |
| **Illustration**| Massive pirate ship on stormy seas, island in distance, storm clouds with lightning |
| **Line style**  | Bold, adventurous — thick outlines                      |
| **Atmosphere**  | Adventurous, free-spirited, dangerous                    |
| **Card BG**     | Ocean wave with ship silhouette                          |

### 5.9. Marvel/DC Superheroes

| Attribute       | Specification                                           |
|----------------|---------------------------------------------------------|
| **Primary BG**  | `#0D1B2A` → `#1B2838` → `#2D4059` (heroic dark)       |
| **Accent**      | Hero Blue `#3B82F6`, Power Red `#EF4444`               |
| **Motifs**      | City skyline, hero poses, energy beams, hero emblems    |
| **Illustration**| Skyscraper rooftops at sunset, hero silhouette with cape/aura, city below |
| **Line style**  | Clean, dynamic — comic-book inspired                     |
| **Atmosphere**  | Heroic, grand, responsibility                            |
| **Card BG**     | City sunset with hero silhouette                          |

### 5.10. Dragon Ball-style Tournament

| Attribute       | Specification                                           |
|----------------|---------------------------------------------------------|
| **Primary BG**  | `#0A0A2E` → `#1A1A4E` → `#2D2D7E` (cosmic blue)      |
| **Accent**      | Ki Orange `#F97316`, Aura Blue `#38BDF8`               |
| **Motifs**      | Tournament arena, energy auras, power level scanners    |
| **Illustration**| Grand tournament arena under open sky, energy pillars rising, distant mountains |
| **Line style**  | Bold, high-energy — speed lines and impact marks        |
| **Atmosphere**  | Competitive, explosive, escalating                       |
| **Card BG**     | Arena with rising energy pillar                           |

### 5.11. Steampunk / Dieselpunk

| Attribute       | Specification                                           |
|----------------|---------------------------------------------------------|
| **Primary BG**  | `#2C1810` → `#4A3228` → `#6B4C3B` (copper-brown)      |
| **Accent**      | Copper `#B87333`, Brass `#CD9B1D`, Steam White `#E8E8E8`|
| **Motifs**      | Gears, steam pipes, airships, clockwork mechanisms      |
| **Illustration**| Industrial cityscape with gears and pipes, airship in smoggy sky, clockwork details |
| **Line style**  | Detailed, mechanical — gear-like precision              |
| **Atmosphere**  | Industrial, inventive, gritty                            |
| **Card BG**     | Gear silhouette with steam clouds                        |

### 5.12. Mecha / Gundam-style

| Attribute       | Specification                                           |
|----------------|---------------------------------------------------------|
| **Primary BG**  | `#0A0A1A` → `#1A1A3A` → `#2D2D5E` (space dark)        |
| **Accent**      | Mecha Red `#DC2626`, Plasma Blue `#60A5FA`, Warning Yellow `#FBBF24` |
| **Motifs**      | Giant robots, hangars, space, beam weapons              |
| **Illustration**| Massive mech in hangar bay with maintenance lights, space backdrop, warning indicators |
| **Line style**  | Angular, mechanical — hard edges and panel lines        |
| **Atmosphere**  | Grand-scale, technological, awe-inspiring               |
| **Card BG**     | Mech silhouette with hangar lighting                     |

### 5.13. Horror / Supernatural

| Attribute       | Specification                                           |
|----------------|---------------------------------------------------------|
| **Primary BG**  | `#050505` → `#1A0A0A` → `#2D1515` (blood-dark)        |
| **Accent**      | Blood Red `#991B1B`, Ghostly Pale `#CBD5E1`, Void Purple `#4C1D95` |
| **Motifs**      | Haunted buildings, ghosts, chains, blood moon           |
| **Illustration**| Abandoned mansion with eerie light, ghostly figures in mist, blood moon in sky |
| **Line style**  | Distorted, uneven — unsettling and organic              |
| **Atmosphere**  | Dread, tension, the unknown                              |
| **Card BG**     | Haunted house silhouette with blood moon                 |

### 5.14. Cổ Trang Kiếm Hiệp (Historical Wuxia)

| Attribute       | Specification                                           |
|----------------|---------------------------------------------------------|
| **Primary BG**  | `#1A0F00` → `#3D2400` → `#5C3A00` (silk-parchment)    |
| **Accent**      | Silk Red `#B91C1C`, Jade Green `#059669`, Brush Gold `#D4A017` |
| **Motifs**      | Chinese architecture, swords, calligraphy, cherry blossoms |
| **Illustration**| Ancient temple with cherry blossom trees, sword stuck in stone, misty mountains behind |
| **Line style**  | Elegant, flowing — brush-stroke inspired                 |
| **Atmosphere**  | Elegant, honor-bound, timeless                           |
| **Card BG**     | Temple silhouette with falling cherry blossoms           |

### 5.15. Sci-fi / Space Opera

| Attribute       | Specification                                           |
|----------------|---------------------------------------------------------|
| **Primary BG**  | `#050510` → `#0A0A2E` → `#1A1A4E` (deep space)        |
| **Accent**      | Nebula Purple `#8B5CF6`, Star White `#F1F5F9`, Plasma Cyan `#22D3EE` |
| **Motifs**      | Spaceships, nebulae, star systems, holographic displays |
| **Illustration**| Vast nebula with distant stars, spaceship bridge with holographic HUD, alien planet horizon |
| **Line style**  | Sleek, futuristic — clean and minimal                   |
| **Atmosphere**  | Vast, unknown, wonder                                    |
| **Card BG**     | Spaceship silhouette against nebula                      |

---

## 6. UI Component SVG Styles

### 6.1. Card Component (World Selection / Power Selection)

```
┌─────────────────────────────┐
│  ╔═══════════════════════╗  │  ← Rarity-colored gradient border
│  ║                       ║  │
│  ║   [World Illustration]║  │  ← SVG illustration (60% height)
│  ║                       ║  │
│  ╠═══════════════════════╣  │  ← Subtle divider line
│  ║  🏷️ Genre Tag         ║  │  ← Colored chip/tag
│  ║  World Name           ║  │  ← Bold heading (Be Vietnam Pro 700)
│  ║  Brief description... ║  │  ← Gray body text (2 lines max)
│  ╚═══════════════════════╝  │
└─────────────────────────────┘
```

**Card Specifications:**
- **Size:** 280×380px (desktop grid), responsive down to 200×300px
- **Border radius:** 16px
- **Border:** 2px solid, animated gradient (CSS `background-clip`)
- **Hover:** Scale 1.05, border glow (box-shadow with rarity color), slight lift (translateY -4px)
- **Active/Selected:** Pulsing border animation, checkmark overlay

### 6.2. Stat Bar Component

```
┌──────────────────────────────────┐
│ ❤️ HP          850 / 1000        │  ← Label + numeric value
│ [████████████░░░░░░░░] 85%       │  ← Animated fill bar
└──────────────────────────────────┘
```

**Bar Specifications:**
- **Height:** 8px (compact) or 12px (expanded)
- **Border radius:** 4px (fully rounded ends)
- **Fill:** Animated gradient (transitions color based on percentage)
- **Animation:** Width transitions with `ease-out` 0.5s, number counts up/down
- **Background:** `rgba(255,255,255,0.1)` (translucent dark)

### 6.3. Choice Button Component

```
┌──────────────────────────────────────┐
│  ► [Choice text here]                │  ← Main choice text
│    ⚠️ Hậu quả: Some consequence...  │  ← Consequence hint (smaller, gray)
└──────────────────────────────────────┘
```

**Button Specifications:**
- **Style:** Ghost button (transparent bg, border)
- **Border:** 1px solid `rgba(255,255,255,0.2)`
- **Border radius:** 12px
- **Hover:** Border becomes brand gold (`#FFB703`), background fills to `rgba(255,183,3,0.08)`
- **Active:** Scale 0.98, fill becomes more opaque
- **Arrow indicator:** SVG triangle → on hover, slides in from left
- **Consequence text:** `font-size: 13px`, color `Mist Gray`, italic

### 6.4. Battle Screen Layout

```
┌───────────────────────────────────────────────────────┐
│                    ⚔️ COMBAT ⚔️                        │
│                                                       │
│  ┌─────────┐          ⚡ 2850          ┌─────────┐   │
│  │  LOKI   │    Chiến lực: 2850        │  ENEMY  │   │
│  │ [avatar]│    Cảnh giới: Kim Đan     │ [avatar]│   │
│  │         │    Tỉ lệ thắng: 67%       │         │   │
│  └─────────┘                           └─────────┘   │
│                                                       │
│  [████████████████████░░░░░░░░] HP: 850/1000          │
│                               [░░░░░░████████████████]│
│                                                       │
│  📝 Combat narration text appears here...              │
│  "Loki tung một quyền mạnh mẽ..."                     │
│                                                       │
│  📊 Stat changes animate in real-time                 │
└───────────────────────────────────────────────────────┘
```

### 6.5. Icon System

All UI icons use a consistent **24×24px grid** with **1.5px strokes**:

| Category   | Icons Needed                                              |
|-----------|-----------------------------------------------------------|
| **Stats**  | Sword (chiến lực), Heart (HP), Brain (tinh thần), Zap (thể lực), Hourglass (tuổi thọ) |
| **Status** | Shield (buff), Skull (debuff), Flame (power-up), Snowflake (freeze) |
| **Items**  | Gem, Scroll, Potion, Weapon, Armor, Ring, Key            |
| **UI**     | Save, Load, Settings, Audio On/Off, Back, Forward, Close |
| **World**  | Mountain, Ocean, City, Forest, Space, Castle, Skull, Ship |
| **Rarity** | Star (S), Diamond (A), Circle (B), Square (C)           |

**Icon Style Rules:**
- Line icons (not filled) for consistency
- 1.5px stroke weight at 24×24
- Rounded line caps and joins
- Single color (inherit from parent or use `currentColor`)
- Animated variants available (e.g., pulsing heart for low HP)

---

## 7. SVG Technical Guidelines

### 7.1. File Structure

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 [WIDTH] [HEIGHT]">
  <defs>
    <!-- Gradients, filters, clip paths, symbols -->
  </defs>
  <g id="layer-name">
    <!-- Layer content -->
  </g>
</svg>
```

### 7.2. Naming Conventions

| Asset Type      | Naming Pattern                              | Example                          |
|----------------|---------------------------------------------|----------------------------------|
| World card     | `world-[id]-card.svg`                       | `world-01-tu-tien-card.svg`     |
| Character      | `chr-[name]-[variant]-[size].svg`           | `chr-loki-confident-256.svg`    |
| NPC template   | `npc-[archetype]-[gender]-[variant].svg`    | `npc-warrior-male-01.svg`       |
| UI icon        | `icon-[category]-[name].svg`                | `icon-stat-sword.svg`           |
| UI component   | `ui-[component]-[variant].svg`              | `ui-card-s-rarity.svg`          |
| Effect         | `fx-[type]-[variant].svg`                   | `fx-aura-fire-01.svg`           |
| Logo           | `logo-[variant].svg`                        | `logo-main.svg`                 |

### 7.3. Performance Budget

| Asset Category     | Max File Size | Max Path Nodes | Max Gradients |
|-------------------|--------------|----------------|---------------|
| World card (full)  | 15 KB        | 200            | 5             |
| Character portrait | 20 KB        | 300            | 8             |
| Chibi portrait     | 8 KB         | 80             | 3             |
| UI icon            | 2 KB         | 30             | 1             |
| UI component       | 5 KB         | 60             | 3             |
| Effect overlay     | 10 KB        | 150            | 10            |
| Logo               | 12 KB        | 100            | 5             |

### 7.4. Gradient Usage Rules

- **Max 3 gradients per SVG** for performance
- Use **linear gradients** for borders and fills
- Use **radial gradients** for glow effects and light sources
- **Animate sparingly:** Only on hover/active states, never on idle elements
- Define gradients in `<defs>` and reference via `url(#gradient-id)`

```xml
<defs>
  <linearGradient id="rarity-s" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#FFD700"/>
    <stop offset="100%" stop-color="#FF6B35"/>
  </linearGradient>
</defs>
```

### 7.5. Filter Effects (Use Sparingly)

```xml
<!-- Glow effect for power-ups and S-tier items -->
<filter id="glow-gold">
  <feGaussianBlur stdDeviation="3" result="blur"/>
  <feFlood flood-color="#FFD703" flood-opacity="0.6" result="color"/>
  <feComposite in="color" in2="blur" operator="in" result="glow"/>
  <feMerge>
    <feMergeNode in="glow"/>
    <feMergeNode in="SourceGraphic"/>
  </feMerge>
</filter>

<!-- Drop shadow for cards -->
<filter id="card-shadow">
  <feDropShadow dx="0" dy="4" stdDeviation="8" flood-color="#000" flood-opacity="0.3"/>
</filter>
```

**Rule:** Max 1 active filter per visible element. Never apply filters to groups with >20 children.

### 7.6. Animation Targets

| Property         | Animated? | Method          | Duration  |
|-----------------|-----------|-----------------|-----------|
| `transform`     | ✅ Yes    | CSS transform   | 0.2–0.5s  |
| `opacity`       | ✅ Yes    | CSS opacity     | 0.2–0.3s  |
| `fill`          | ⚠️ Hover only | CSS fill     | 0.2s      |
| `stroke`        | ⚠️ Hover only | CSS stroke  | 0.2s      |
| `filter` (glow) | ⚠️ Hover only | CSS filter | 0.3s      |
| `d` (path morph)| ❌ Rare   | GSAP MorphSVG  | 0.5–1s    |

**Hardware-accelerated properties only:** `transform`, `opacity`. Avoid animating `width`, `height`, `top`, `left`.

### 7.7. SVG Sprite Sheet (for Icons)

Combine all icons into a single SVG sprite sheet for efficiency:

```xml
<svg xmlns="http://www.w3.org/2000/svg" style="display:none">
  <symbol id="icon-sword" viewBox="0 0 24 24">
    <path d="M14.5 2.5L21.5 9.5..." stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  </symbol>
  <symbol id="icon-heart" viewBox="0 0 24 24">
    <path d="M12 21.35l-1.45-1.32..." stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  </symbol>
  <!-- ... more symbols ... -->
</svg>

<!-- Usage -->
<svg width="24" height="24"><use href="#icon-sword"/></svg>
```

---

## 8. Responsive Breakpoints

| Breakpoint   | Layout Changes                                      |
|-------------|-----------------------------------------------------|
| ≥1280px     | Full layout: story left + stats panel right (320px) |
| ≥1024px     | Stats panel collapses to icons only (60px)          |
| ≥768px      | Cards: 3-column grid, battle screen stacks vertically|
| ≥640px      | Cards: 2-column grid, stat panel as bottom sheet    |
| <640px      | Cards: 1-column, stat panel hidden (toggle to show) |

---

## 9. Dark Mode Specification

The game uses a **dark-first design** (the only mode). Light mode is not supported.

**Dark surfaces hierarchy:**
1. Page background: `#0D0D12` (Void Black)
2. Card/panel background: `#1A1B3A` (Deep Indigo) with `backdrop-filter: blur(10px)`
3. Elevated surfaces (modals): `#2D1B69` (Midnight Purple)
4. Input fields: `rgba(255,255,255,0.05)` with `border: 1px solid rgba(255,255,255,0.1)`
5. Hover states: `rgba(255,255,255,0.08)` overlay

---

## 10. React Integration Guide

### 10.1. Inline SVG Components

All SVGs should be imported as React components for full CSS/JS control:

```tsx
// components/ui/Icon.tsx
import { type SVGProps } from 'react';

// Import SVG sprite sheet
import '../assets/icons-sprite.svg';

interface IconProps extends SVGProps<SVGSVGElement> {
  name: 'sword' | 'heart' | 'brain' | 'zap' | 'hourglass' | 'shield' | 'skull' | 'flame';
  size?: number;
}

export function Icon({ name, size = 24, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      {...props}
    >
      <use href={`#icon-${name}`} />
    </svg>
  );
}
```

### 10.2. World Card Component Pattern

```tsx
// components/world-select/WorldCard.tsx
interface WorldCardProps {
  id: number;
  name: string;
  genre: string;
  description: string;
  illustration: React.FC<React.SVGProps<SVGSVGElement>>;
  rarity?: 'S' | 'A' | 'B' | 'C';
  selected?: boolean;
  onClick?: () => void;
}

export function WorldCard({ id, name, genre, description, illustration: Illustration, rarity = 'B', selected, onClick }: WorldCardProps) {
  return (
    <button
      onClick={onClick}
      className={`group relative rounded-2xl border-2 p-0 overflow-hidden transition-all duration-300
        hover:scale-105 hover:-translate-y-1
        ${selected ? 'ring-2 ring-royal-gold shadow-lg shadow-royal-gold/20' : 'border-white/10'}`}
      aria-pressed={selected}
      aria-label={`Chọn thế giới: ${name}`}
    >
      {/* Illustration (60% height) */}
      <div className="aspect-[7/5] overflow-hidden">
        <Illustration className="w-full h-full" />
      </div>
      {/* Info */}
      <div className="p-4">
        <GenreTag genre={genre} rarity={rarity} />
        <h3 className="text-lg font-bold text-starlight mt-2">{name}</h3>
        <p className="text-sm text-mist mt-1 line-clamp-2">{description}</p>
      </div>
    </button>
  );
}
```

### 10.3. Character Portrait Component

```tsx
// components/battle/CharacterPortrait.tsx
interface CharacterPortraitProps {
  variant: 'confident' | 'determined' | 'danger' | 'powerup' | 'injured';
  size?: 'sm' | 'md' | 'lg';
  name: string;
}

const sizeMap = { sm: 128, md: 256, lg: 512 };

export function CharacterPortrait({ variant, size = 'md', name }: CharacterPortraitProps) {
  // Dynamically import SVG based on variant
  const SvgComponent = React.lazy(() => import(`../assets/characters/chr-loki-${variant}-${sizeMap[size]}.svg`));

  return (
    <div className="relative" role="img" aria-label={`Portrait của ${name} — trạng thái ${variant}`}>
      <React.Suspense fallback={<div className="animate-pulse bg-white/5 rounded-full" />}>
        <SvgComponent width={sizeMap[size]} height={sizeMap[size]} />
      </React.Suspense>
    </div>
  );
}
```

### 10.4. Stat Bar Component with Animation

```tsx
// components/stats/StatBar.tsx
import { useEffect, useRef, useState } from 'react';

interface StatBarProps {
  label: string;
  value: number;
  max: number;
  color: string; // Tailwind class like 'bg-hp-green'
  icon?: React.ReactNode;
}

export function StatBar({ label, value, max, color, icon }: StatBarProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const percent = (displayValue / max) * 100;

  useEffect(() => {
    // Animate number counting
    const diff = value - displayValue;
    const step = Math.sign(diff) * Math.max(1, Math.abs(diff) / 10);
    const timer = setInterval(() => {
      setDisplayValue(prev => {
        const next = prev + step;
        if ((step > 0 && next >= value) || (step < 0 && next <= value)) {
          clearInterval(timer);
          return value;
        }
        return next;
      });
    }, 30);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="flex items-center gap-2">
      {icon && <span className="text-mist text-sm">{icon}</span>}
      <div className="flex-1">
        <div className="flex justify-between text-xs">
          <span className="text-mist font-medium tracking-wider uppercase">{label}</span>
          <span className="text-royal-gold font-mono font-medium">{Math.round(displayValue)}</span>
        </div>
        <div className="h-2 mt-1 rounded-full bg-white/10 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ease-out ${color}`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
```

---

## 11. SVG Accessibility

### 11.1. Required Attributes

| Element Type     | Required Attributes                                           |
|-----------------|---------------------------------------------------------------|
| Decorative SVG  | `aria-hidden="true"` (hidden from screen readers)             |
| Meaningful SVG  | `role="img"` + `aria-label="Description in Vietnamese"`      |
| Interactive SVG | `role="button"` + `aria-label` + `tabindex="0"` + keyboard handler |
| Icon SVG        | `aria-hidden="true"` (parent element has the label)           |

### 11.2. Color Contrast Requirements

All text-on-background combinations must meet **WCAG AA** (4.5:1 ratio):

| Text Color        | Background        | Ratio   | Pass? |
|------------------|-------------------|---------|-------|
| Starlight White (`#F1FAEE`) | Void Black (`#0D0D12`) | 18.2:1 | ✅ AAA |
| Starlight White (`#F1FAEE`) | Deep Indigo (`#1A1B3A`) | 12.8:1 | ✅ AAA |
| Mist Gray (`#A8DADC`) | Void Black (`#0D0D12`) | 9.1:1  | ✅ AAA |
| Royal Gold (`#FFB703`) | Deep Indigo (`#1A1B3A`) | 7.2:1  | ✅ AAA |
| HP Red (`#EF476F`) | White (`#FFFFFF`) | 3.8:1  | ⚠️ Use for decorative only, pair with icon/text |

### 11.3. Focus Indicators

All interactive SVG elements must have visible focus:

```css
/* Focus ring for SVG buttons */
svg:focus-visible,
button:focus-visible svg {
  outline: 2px solid var(--color-royal-gold);
  outline-offset: 2px;
  border-radius: 4px;
}
```

### 11.4. Motion Preferences

Respect `prefers-reduced-motion` for users who need reduced animations:

```css
@media (prefers-reduced-motion: reduce) {
  /* Disable stat bar counting animation */
  .stat-bar-fill { transition: none; }
  
  /* Disable card hover scale */
  .world-card { transition: none; }
  .world-card:hover { transform: none; }
  
  /* Disable typewriter effect */
  .typewriter { animation: none; }
  .typewriter::after { display: none; }
  
  /* Disable battle screen slide-in */
  .battle-screen { animation: none; opacity: 1; }
}
```

---

## 12. Game Logo Design

### 12.1. Concept

The logo combines the Vietnamese cultural identity with the anime/gacha aesthetic:

**Primary elements:**
- **"XUYÊN KHÔNG"** in bold Be Vietnam Pro Black (900 weight)
- A **portal/rift** shape behind the text (representing transmigration)
- **Energy particles** emanating from the portal
- **Subtle dragon motif** woven into the portal edges (Vietnamese cultural element)

### 12.2. Logo Variants

| Variant       | Usage                    | Size           | Details                          |
|--------------|--------------------------|----------------|----------------------------------|
| **Full**      | Start screen, splash     | 400×120px      | Text + portal + particles        |
| **Compact**   | Header, in-game top bar  | 200×60px       | Text only (simplified strokes)   |
| **Icon**      | Favicon, app icon        | 64×64px        | Portal shape only (no text)      |
| **Animated**  | Start screen             | 400×120px      | Full logo with CSS portal animation |

### 12.3. Logo Colors

```
Text fill:        Royal Gold (#FFB703)
Text stroke:      Deep Indigo (#1A1B3A) — 2px outline for readability
Portal fill:      Gradient from Midnight Purple (#2D1B69) to Void Black (#0D0D12)
Portal edge glow: Royal Gold (#FFB703) with 60% opacity, feGaussianBlur(4)
Particle color:   Royal Gold (#FFB703) fading to transparent
Dragon motif:     Silk Purple (#7C3AED) at 40% opacity (subtle)
```

### 12.4. Animated Logo CSS

```css
.logo-portal {
  animation: portal-pulse 3s ease-in-out infinite;
}

.logo-particle {
  animation: particle-float 4s ease-in-out infinite;
}

@keyframes portal-pulse {
  0%, 100% { filter: drop-shadow(0 0 8px rgba(255,183,3,0.4)); }
  50% { filter: drop-shadow(0 0 20px rgba(255,183,3,0.8)); }
}

@keyframes particle-float {
  0%, 100% { opacity: 0.3; transform: translateY(0); }
  50% { opacity: 1; transform: translateY(-8px); }
}
```

---

## 13. TailwindCSS Class Mappings

### 13.1. Custom Theme Configuration

```js
// tailwind.config.js
export default {
  theme: {
    extend: {
      colors: {
        // Brand
        'crimson': '#E63946',
        'royal-gold': '#FFB703',
        'deep-indigo': '#1A1B3A',
        'midnight-purple': '#2D1B69',
        'starlight': '#F1FAEE',
        'mist': '#A8DADC',
        'void-black': '#0D0D12',
        
        // Semantic
        'hp-green': '#06D6A0',
        'hp-yellow': '#FFD166',
        'hp-red': '#EF476F',
        'buff-blue': '#4CC9F0',
        'debuff-purple': '#9B5DE5',
        'power-orange': '#F77F00',
        'mental-cyan': '#00B4D8',
        'stamina-lime': '#B5E48C',
        
        // Vietnamese cultural
        'lucky-red': '#DC2626',
        'lotus-pink': '#EC4899',
        'dragon-green': '#059669',
        'silk-purple': '#7C3AED',
        
        // Rarity
        'rarity-s': '#FFD700',
        'rarity-a': '#9B5DE5',
        'rarity-b': '#4CC9F0',
        'rarity-c': '#A8DADC',
      },
      fontFamily: {
        'heading': ['"Be Vietnam Pro"', 'Inter', 'sans-serif'],
        'body': ['"Be Vietnam Pro"', '"Noto Sans Vietnamese"', 'sans-serif'],
        'mono': ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      borderRadius: {
        'card': '16px',
        'button': '12px',
        'bar': '4px',
      },
      boxShadow: {
        'card-glow': '0 0 20px rgba(255,183,3,0.15)',
        'card-hover': '0 8px 30px rgba(0,0,0,0.4)',
        'battle': '0 0 40px rgba(239,71,111,0.2)',
      },
      animation: {
        'typewriter': 'typewriter 0.05s steps(1) forwards',
        'stat-count': 'stat-count 0.5s ease-out forwards',
        'portal-pulse': 'portal-pulse 3s ease-in-out infinite',
        'card-shimmer': 'card-shimmer 2s linear infinite',
        'glow-pulse': 'glow-pulse 1.5s ease-in-out infinite',
      },
    },
  },
};
```

### 13.2. Utility Classes Quick Reference

| Element              | Tailwind Classes                                              |
|---------------------|---------------------------------------------------------------|
| **World card**       | `rounded-card bg-deep-indigo border border-white/10 overflow-hidden transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:shadow-card-hover` |
| **Choice button**    | `w-full text-left px-5 py-4 rounded-button border border-white/20 bg-transparent hover:border-royal-gold hover:bg-royal-gold/5 transition-all duration-200 active:scale-[0.98]` |
| **Stat bar (bg)**    | `h-2 rounded-bar bg-white/10 overflow-hidden`                 |
| **Stat bar (fill)**  | `h-full rounded-bar transition-all duration-500 ease-out`     |
| **Story text**       | `font-body text-base leading-relaxed text-starlight`          |
| **Consequence text** | `text-sm text-mist italic mt-1`                               |
| **Panel background** | `bg-deep-indigo/80 backdrop-blur-xl border-l border-white/10` |
| **S-tier glow**      | `border-2 border-rarity-s shadow-[0_0_15px_rgba(255,215,0,0.3)] animate-glow-pulse` |
| **Battle screen**    | `fixed inset-0 z-50 bg-void-black/95 backdrop-blur-sm flex flex-col items-center justify-center` |
| **Genre tag**        | `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium` |

### 13.3. Animation Keyframes (in CSS or Tailwind config)

```css
/* Typewriter for story narration */
@keyframes typewriter {
  from { max-height: 0; opacity: 0; }
  to { max-height: 2000px; opacity: 1; }
}

/* Card shimmer for S-tier */
@keyframes card-shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

/* Glow pulse for power-ups */
@keyframes glow-pulse {
  0%, 100% { box-shadow: 0 0 10px rgba(255,183,3,0.2); }
  50% { box-shadow: 0 0 25px rgba(255,183,3,0.6); }
}

/* Stat change pop (+/- indicator) */
@keyframes stat-pop {
  0% { transform: translateY(0) scale(1); opacity: 1; }
  100% { transform: translateY(-20px) scale(1.2); opacity: 0; }
}

/* Battle screen slide-in */
@keyframes battle-slide {
  0% { transform: translateY(100%); opacity: 0; }
  100% { transform: translateY(0); opacity: 1; }
}
```

---

## 14. Asset Production Pipeline

### 14.1. Tools
- **Creation:** Adobe Illustrator or Inkscape (vector)
- **Optimization:** SVGO (SVG Optimizer) for path reduction
- **Animation:** CSS animations (simple) + GSAP (complex sequences)
- **Assembly:** React components inline SVG or imported

### 14.2. Export Settings
- All SVGs exported with `viewBox` (no fixed width/height for responsive assets)
- Character portraits: Fixed `viewBox="0 0 512 512"`
- Icons: Fixed `viewBox="0 0 24 24"`
- Optimized with SVGO: remove metadata, comments, hidden elements, simplify paths

### 14.3. Critical Path (First Load)
Only these SVGs are needed for initial page load:
1. Game logo
2. Start screen background
3. 15 world card thumbnails (compressed)
4. 10 core UI icons (from sprite sheet)

All other assets load on-demand when their respective screens appear.

---

## 15. Example SVG — World Card Thumbnail

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 200">
  <defs>
    <linearGradient id="tu-tien-bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#302B63"/>
      <stop offset="100%" stop-color="#0F0C29"/>
    </linearGradient>
    <linearGradient id="mist" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00C9A7" stop-opacity="0"/>
      <stop offset="50%" stop-color="#00C9A7" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#00C9A7" stop-opacity="0"/>
    </linearGradient>
  </defs>
  
  <!-- Background -->
  <rect width="280" height="200" fill="url(#tu-tien-bg)"/>
  
  <!-- Mountains -->
  <polygon points="0,200 70,80 140,200" fill="#1A1A3A" opacity="0.8"/>
  <polygon points="100,200 180,60 260,200" fill="#1A1A3A" opacity="0.6"/>
  <polygon points="40,200 110,100 180,200" fill="#2D2D5E" opacity="0.5"/>
  
  <!-- Floating mountain (xianxia element) -->
  <ellipse cx="210" cy="70" rx="35" ry="15" fill="#2D1B69"/>
  <polygon points="185,70 210,30 235,70" fill="#3D3D7E"/>
  
  <!-- Qi rivers (mist) -->
  <rect x="0" y="140" width="280" height="20" fill="url(#mist)" opacity="0.5"/>
  
  <!-- Qi particles -->
  <circle cx="50" cy="120" r="2" fill="#00C9A7" opacity="0.7"/>
  <circle cx="120" cy="100" r="1.5" fill="#FFD700" opacity="0.6"/>
  <circle cx="200" cy="90" r="2" fill="#00C9A7" opacity="0.5"/>
  <circle cx="250" cy="130" r="1" fill="#FFD700" opacity="0.8"/>
  
  <!-- Lotus (signature motif) -->
  <g transform="translate(140,150) scale(0.5)" opacity="0.6">
    <ellipse cx="0" cy="-10" rx="8" ry="15" fill="#EC4899" transform="rotate(-30)"/>
    <ellipse cx="0" cy="-10" rx="8" ry="15" fill="#EC4899" transform="rotate(0)"/>
    <ellipse cx="0" cy="-10" rx="8" ry="15" fill="#EC4899" transform="rotate(30)"/>
    <circle cx="0" cy="0" r="4" fill="#FFD703"/>
  </g>
</svg>
```

---

*This art style guide is a living document. Update as assets are produced and the visual identity evolves.*
