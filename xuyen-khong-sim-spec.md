# Xuyên Không Simulation Game — Specification

## 1. Project Overview

**Name:** Xuyên Không Sim (TBD — can be renamed)
**Type:** AI-powered choice-based interactive fiction / simulation game
**Platform:** Web application (browser-based)
**Language:** Vietnamese (full VN UI and story content)
**Tagline:** "Bạn là người xuyên không. Mỗi lựa chọn thay đổi số phận."

A text-based RPG simulation game where the player is a transmigrator (xuyên không) who chooses a world, acquires powers, and navigates branching storylines driven by AI (Google Gemini). The story dynamically adapts to player choices — never following a fixed original plot.

---

## 2. Character Profile (Player)

| Attribute       | Value                                                                 |
|----------------|-----------------------------------------------------------------------|
| **Tên**         | Loki                                                                  |
| **Giới tính**   | Nam                                                                   |
| **Tuổi**        | 18                                                                    |
| **Vẻ ngoài**    | Đẹp trai                                                              |
| **Gia đình**    | Không có gia đình (mồ côi / cô độc)                                  |
| **Tính cách**   | Lí trí, quyết đoán, thông minh, tinh thần mạnh mẽ, ý chí bất khuất, kiên trì, phản anh hùng, yêu bản thân |
| **Sức khỏe**    | Bằng người tập võ 10 năm                                             |
| **Kỹ năng**     | Thông thạo vũ khí và võ thuật                                        |
| **Nền tảng**    | Người xuyên không (transmigrator)                                     |

---

## 3. Tech Stack

| Layer          | Technology                                           |
|---------------|------------------------------------------------------|
| **Frontend**   | React + Vite + TailwindCSS                          |
| **UI Style**   | Anime / Gacha aesthetic — bright colors, card layouts, animations |
| **Visual Art** | Custom SVG illustrations (worlds, characters, UI icons) |
| **AI Backend** | Google Gemini API (user provides their own API key)  |
| **State**      | React state management (useReducer / Zustand)        |
| **Storage**    | Browser localStorage (auto-save, unlimited named save slots) |
| **Audio**      | Full audio — background music per world/scenario + sound effects (combat, UI clicks, transitions) |
| **Build**      | Vite bundler                                         |
| **Styling**    | TailwindCSS utility-first + custom CSS for animations |

---

## 4. Game Flow

### 4.1. Start Screen
- Game title with animated SVG logo
- "Bắt đầu" (Start) button
- "Tiếp tục" (Continue) button — loads from localStorage if save exists
- Settings: audio toggle, text speed, API key configuration

### 4.2. World Selection (15 Worlds)
- Displayed as a **card grid** (scrollable, responsive)
- Each card shows:
  - SVG world illustration
  - World name
  - Genre tag (anime, tu tiên, đô thị, cao võ, etc.)
  - Brief 1-line description
- Player clicks a card to select → confirmation modal
- **15 world categories to include:**
  1. Tu tiên (Cultivation / Xianxia)
  2. Anime shounen (Naruto-style)
  3. Anime sinh tồn (Sword Art Online-style)
  4. Manhwa hành động (Solo Leveling-style)
  5. Đô thị hiện đại (Modern urban, superpowers)
  6. Cao võ (Martial arts martial world)
  7. Zombie apocalypse
  8. One Piece-style pirates
  9. Marvel/DC superheroes
  10. Dragon Ball-style martial tournament
  11. Steampunk / Dieselpunk
  12. Mecha / Gundam-style
  13. Horror / Supernatural
  14. Historical wuxia (Cổ trang kiếm hiệp)
  15. Sci-fi / Space opera

### 4.3. Starting Options (3 + Custom)
After selecting a world, the game presents:
- **3 AI-suggested starting scenarios** (with descriptions)
- **Option to type your own custom start**
- Example structure:
  ```
  1. [Scenario A]: Bạn xuất hiện tại một làng nhỏ vùng ven...
  2. [Scenario B]: Bạn tỉnh dậy trong phòng của một học sinh...
  3. [Scenario C]: Bạn được summon bởi một nữ thần...
  4. [Tùy chỉnh]: Nhập cách khởi đầu của bạn...
  ```

### 4.4. Power Selection (5 Abilities)
After the starting scenario is set:
- Game proposes **5 superpowers** relevant to the chosen world
- Each power has:
  - Name
  - Description
  - Rarity tier (S/A/B/C)
  - If OP: **debuff tags** shown (e.g., ⚠️ Tàn phá cơ thể, ⚠️ Suy giảm tinh thần, ⚠️ Giảm tuổi thọ)
- Player picks 1 or types a custom ability
- **If custom ability is too OP:** AI adds reasonable debuffs automatically

### 4.5. Main Gameplay Loop
```
┌─────────────────────────────────────────┐
│  1. AI narrates story segment           │
│  2. Display: story text + stat changes  │
│  3. Player chooses:                     │
│     - 3 AI-suggested choices            │
│       (each shows consequences)         │
│     - OR types custom action            │
│  4. AI generates new story branch       │
│  5. Update stats, inventory, status     │
│  6. Repeat from step 1                  │
└─────────────────────────────────────────┘
```

**Key rules for the AI narrator:**
- Story MUST change based on player choices — never follow the original plot path
- Each choice must have visible consequences
- The narrator adapts to custom inputs creatively
- Maintain internal consistency with established world rules

### 4.6. Combat System
When combat occurs, a **separate animated battle screen** appears:
- **Left side:** Player character (SVG portrait)
- **Right side:** Enemy character (SVG portrait)
- **Display elements:**
  - Player name + enemy name
  - Combat realm/level (Cảnh giới) for both
  - Combat power (Chiến lực) numeric value for both
  - Win rate percentage (Tỉ lệ thắng)
  - HP bar (animated)
  - Active buffs/debuffs icons
- **Combat flow:**
  1. Battle screen slides in with transition animation
  2. AI narrates combat actions
  3. Stats update in real-time (animated number changes)
  4. Combat ends → return to story with results
- **Death condition:** HP reaches 0 → Game Over screen

---

## 5. Stat System

### 5.1. Core Stats (always visible in floating side panel)

| Stat               | Description                                      | Range     |
|-------------------|--------------------------------------------------|-----------|
| **Chiến lực** (Combat Power) | Overall battle strength              | 1 – ∞     |
| **HP** (Sức khỏe) | Health points                                     | 0 – 1000  |
| **Tuổi thọ** (Lifespan) | Remaining lifespan (affected by debuffs)    | Unknown   |
| **Tinh thần** (Mental) | Mental state / sanity                         | 0 – 100   |
| **Thể lực** (Stamina) | Physical energy for actions                | 0 – 100   |

### 5.2. Derived Stats
| Stat               | Description                                      |
|-------------------|--------------------------------------------------|
| **Cảnh giới** (Realm) | Cultivation/martial level (shown in combat)   |
| **Kỹ năng** (Skills) | List of acquired skills/abilities               |
| **Vật phẩm** (Items) | Inventory of items                              |

### 5.3. Status Effects
- Buffs (✅): Temporary positive effects (e.g., +% chiến lực)
- Debuffs (⚠️): Negative effects (e.g., -tuổi thọ, -tinh thần)
- Each effect has: name, icon, duration, description

### 5.4. Change Log
- After each story segment, display a change summary:
  ```
  📊 Thay đổi:
  + Chiến lực: 150 → 220 (+70)
  + Nhận được: Thanh gươm cổ đại [Vật phẩm]
  + Debuff: Suy giảm tinh thần -10 (do sử dụng năng lực)
  ```

---

## 6. Floating Side Panel (Stats Dashboard)

- **Position:** Right side of screen, always visible
- **Behavior:** Collapsible (toggle button), scrollable
- **Contents top-to-bottom:**
  1. Character name + portrait SVG
  2. Core stats (HP bar, chiến lực, tinh thần, thể lực)
  3. Active buffs/debuffs (icon list)
  4. Current realm/level
  5. Inventory summary (item count, expandable)
  6. Change log (last 5 changes)
- **Animation:** Stats animate when values change (number counting, bar filling)

---

## 7. UI/UX Design

### 7.1. Anime/Gacha Visual Style
- **Color palette:** Vibrant anime-inspired (deep purple, gold accents, neon highlights)
- **Typography:** Modern Vietnamese-friendly font (e.g., Inter, Noto Sans Vietnamese)
- **Card design:** Rounded corners, gradient borders, hover glow effects
- **Animations:**
  - Page transitions (slide/fade)
  - Text typewriter effect for story narration
  - Card hover animations (scale + glow)
  - Battle screen slide-in transition
  - Stat change pop animations (+/- indicators)
  - Power selection reveal (cards flip/animate in)
- **Responsive:** Works on desktop (primary) and tablet; mobile is secondary

### 7.2. Key Screens
1. **Home/Start** — Title, start/continue/settings
2. **World Selection** — Card grid of 15 worlds
3. **Starting Options** — Choice cards + custom input
4. **Power Selection** — 5 ability cards with rarity tiers
5. **Main Story** — Story text + choice buttons + stat panel
6. **Battle Screen** — Animated combat overlay
7. **Game Over** — Death screen with restart option
8. **Settings** — API key, audio, text speed

### 7.3. SVG Assets Needed
- 15 world illustrations (one per world type)
- 1 player character portrait (Loki)
- Enemy/NPC placeholder portraits (reusable templates)
- UI icons (buff/debuff, items, combat, stats)
- Game logo

---

## 8. AI Prompt Engineering

### 8.1. System Prompt Structure
The AI (Google Gemini) must be given a system prompt that enforces:
- **Role:** Narrator (người dẫn chuyện)
- **Rules:**
  1. Always present exactly 3 choices + allow custom input
  2. Each choice must show consequences
  3. Story branches based on choices — NEVER follow original plot
  4. Display stat changes after each segment
  5. Show combat stats (cảnh giới, chiến lực, tỉ lệ thắng) in battles
  6. If chosen power is too OP → add debuffs (tàn phá cơ thể, suy giảm tinh thần, giảm tuổi thọ)
  7. Respect player's custom choices for world, start, and abilities
  8. Maintain internal consistency
  9. Write in Vietnamese

### 8.2. Conversation State Management
- Maintain full conversation history with Gemini
- System prompt + story context + player stats sent with each request
- Parse AI responses into structured format:
  ```json
  {
    "narrative": "...",
    "choices": [
      {"text": "...", "consequences": "..."},
      {"text": "...", "consequences": "..."},
      {"text": "...", "consequences": "..."}
    ],
    "statChanges": {
      "chiLuc": +70,
      "hp": -20,
      "newItems": ["..."],
      "newDebuffs": ["..."]
    },
    "isCombat": false,
    "combatData": null
  }
  ```

### 8.3. API Key Configuration
- User enters their Google Gemini API key in Settings
- Stored in localStorage
- Used for all subsequent API calls
- Clear instructions for getting a Gemini API key

---

## 9. Save System

- **Storage:** Browser localStorage
- **Auto-save:** After every choice/segment
- **Unlimited named save slots:**
  - Player can manually save with a name (e.g., "Loki - Tu Tiên - Chapter 5")
  - Auto-save overwrites the current active save
  - Load screen shows all saves with: name, world, play time, last saved date
- **Save data includes:**
  - Full conversation history (for AI context)
  - All player stats
  - Current world and scenario
  - Inventory and abilities
  - Play time

---

## 10. Audio System

| Audio Type        | Description                                          |
|------------------|------------------------------------------------------|
| **BGM**          | Background music tracks per world theme (looping)    |
| **Combat BGM**   | Battle-specific music (energetic, tense)             |
| **SFX: UI**      | Button clicks, card flips, panel open/close          |
| **SFX: Story**   | Typewriter sound, page turn, notification chime      |
| **SFX: Combat**  | Hit sounds, power-up, defeat, victory                |
| **SFX: Status**  | Buff/debuff apply sounds, level up                   |

- Audio files will be free-use / CC0 or self-generated
- Volume controls: Master, BGM, SFX (separate sliders)
- Mute toggle in settings
- Audio preloading for smooth transitions

---

## 11. Project Structure (Proposed)

```
xuyen-khong-sim/
├── public/
│   ├── audio/
│   │   ├── bgm/
│   │   └── sfx/
│   └── svg/
│       ├── worlds/
│       ├── characters/
│       └── icons/
├── src/
│   ├── components/
│   │   ├── ui/              # Shared UI components (Button, Card, Modal, etc.)
│   │   ├── story/           # Story display, choice buttons, narration
│   │   ├── battle/          # Battle screen, combat stats, animations
│   │   ├── stats/           # Floating side panel, stat bars, change log
│   │   ├── world-select/    # World selection card grid
│   │   ├── power-select/    # Ability selection cards
│   │   └── settings/        # Settings, API key input
│   ├── engine/
│   │   ├── gemini.ts        # Gemini API integration
│   │   ├── prompts.ts       # System prompts and prompt templates
│   │   ├── parser.ts        # Parse AI responses into structured data
│   │   └── types.ts         # TypeScript types for game state
│   ├── state/
│   │   ├── gameStore.ts     # Zustand store for game state
│   │   └── saveManager.ts   # localStorage save/load logic
│   ├── data/
│   │   ├── worlds.ts        # 15 world definitions
│   │   ├── powers.ts        # Power/debuff templates
│   │   └── constants.ts     # Game constants
│   ├── hooks/               # Custom React hooks
│   ├── utils/               # Utility functions
│   ├── assets/              # SVG files
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

---

## 12. Development Phases

### Phase 1: Core Engine
- [ ] Project setup (Vite + React + TailwindCSS + TypeScript)
- [ ] Gemini API integration with prompt engineering
- [ ] Basic story loop (narrate → choose → narrate)
- [ ] Conversation state management
- [ ] localStorage save/load

### Phase 2: Game Flow
- [ ] Home/start screen
- [ ] World selection (15 cards)
- [ ] Starting options (3 + custom)
- [ ] Power selection (5 abilities with debuff logic)
- [ ] Game over screen

### Phase 3: Stat System & Battle
- [ ] Core stat tracking (chiến lực, HP, tinh thần, etc.)
- [ ] Floating side panel UI
- [ ] Battle screen with animated stats
- [ ] Combat win rate calculation display
- [ ] Debuff/buff system

### Phase 4: UI Polish
- [ ] SVG world illustrations
- [ ] Character portraits
- [ ] Animations (typewriter, card transitions, stat changes)
- [ ] Responsive design
- [ ] Anime/gacha aesthetic refinement

### Phase 5: Audio & Final Polish
- [ ] Audio system (BGM + SFX)
- [ ] Settings panel (API key, audio, text speed)
- [ ] Unlimited named save slots UI
- [ ] Performance optimization
- [ ] Error handling (API failures, offline state)

---

## 13. Open Questions (Resolved)

| Question | Answer |
|----------|--------|
| Platform? | Web app |
| Story engine? | AI-powered (Google Gemini) |
| UI style? | Anime/gacha |
| Language? | Vietnamese |
| Save system? | localStorage, unlimited named slots |
| World selection UI? | Card grid |
| Combat display? | Animated battle screen |
| Ability system? | 5 initial choices + evolution over time |
| Tech stack? | React + Vite + TailwindCSS |
| Stats display? | Floating side panel |
| Visual assets? | Custom SVG illustrations |
| Choice input? | Fully open-ended (AI adapts) |
| AI provider? | Google Gemini (user's own API key) |
| Death state? | Game over + restart |
| Session length? | Long (30+ min), player-driven |
| Audio? | Full audio (BGM + SFX) |
