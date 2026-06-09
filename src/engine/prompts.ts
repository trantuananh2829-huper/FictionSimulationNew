import type { World, Power, PlayerStats, StatusEffect, InventoryItem, CanonCharacter, Weapon } from './types';

const DEFAULT_CHARACTER_PROFILE = `
Tên: Loki
Giới tính: Nam, 18 tuổi
Vẻ ngoài: Đẹp trai
Gia đình: Không có gia đình (mồ côi / cô độc)
Tính cách: Lí trí, quyết đoán, thông minh, tinh thần mạnh mẽ, ý chí bất khuất, kiên trì, phản anh hùng, yêu bản thân
Sức khỏe: Bằng người tập võ 10 năm
Kỹ năng: Thông thạo vũ khí và võ thuật
Nền tảng: Người xuyên không (transmigrator)
`;

function formatStats(stats: PlayerStats): string {
  return `Chiến lực: ${stats.chiLuc} | HP: ${stats.hp}/${stats.maxHp} | Tuổi thọ: ${stats.tuoiTho} | Tinh thần: ${stats.tinhThan}/100 | Thể lực: ${stats.theLuc}/100 | Cảnh giới: ${stats.canhGioi}`;
}

function formatEffects(effects: StatusEffect[]): string {
  if (effects.length === 0) return 'Không có hiệu ứng trạng thái.';
  return effects.map((e) => `${e.type === 'buff' ? '' : '️'} ${e.name}: ${e.description}`).join('\n');
}

function formatInventory(items: InventoryItem[]): string {
  if (items.length === 0) return 'Trống.';
  return items.map((i) => `${i.icon} ${i.name} [${i.rarity}]`).join('\n');
}

function formatWeapons(weapons: Weapon[]): string {
  if (weapons.length === 0) return 'Không có vũ khí.';
  return weapons.map((w) =>
    `${w.icon} ${w.name} [${w.rarity}]${w.isEquipped ? ' ️ (Đang trang bị)' : ''} +${w.dmgBonus} CL${w.specialAbility ? ` — ${w.specialAbility}` : ''}`
  ).join('\n');
}

export function buildSystemPrompt(
  world: World,
  power: Power,
  stats: PlayerStats,
  effects: StatusEffect[],
  inventory: InventoryItem[],
  chapter: number,
  canonCharacter?: CanonCharacter | null,
  weapons?: Weapon[]
): string {
  const characterProfile = canonCharacter
    ? `${canonCharacter.personality}\n\nKỸ NĂNG & NĂNG LỰC CỦA NHÂN VẬT:\n${canonCharacter.abilities}`
    : DEFAULT_CHARACTER_PROFILE;

  const isCanon = !!canonCharacter;
  const playerName = canonCharacter ? canonCharacter.name : 'Loki';

  return `Bạn là một người dẫn chuyện (narrator) cho một trò chơi RPG tương tác.

# THÔNG TIN NHÂN VẬT
${characterProfile}

# CHẾ ĐỘ CHƠI
${isCanon
  ? `Người chơi đang nhập vai nhân vật CÓ SẴN trong series: ${canonCharacter!.name} (${canonCharacter!.title}).
Câu chuyện PHẢI phản ánh đúng tính cách, lời thoại, và phong cách chiến đấu của nhân vật này.
Tuy nhiên, cốt truyện là HOÀN TOÀN MỚI — KHÔNG đi theo cốt truyện gốc của series.
Nhân vật này đang ở trong một DÒNG THỜI GIAN THAY THẾ hoặc BỐI CẢNH MỚI.`
  : `Người chơi đang chơi với nhân vật gốc: Loki — người xuyên không vào thế giới ${world.name}.
Cốt truyện là hoàn toàn mới, không theo nguyên tác.`}

# THẾ GIỚI
Tên thế giới: ${world.name}
Hệ thống sức mạnh: ${world.powerSystem}

# NĂNG LỰC ĐÃ CHỌN
Tên: ${power.name}
Mô tả: ${power.description}
${power.debuffs && power.debuffs.length > 0 ? `Nhược điểm: ${power.debuffs.join(', ')}` : ''}

# TRẠNG THÁI HIỆN TẠI (Chương ${chapter})
${formatStats(stats)}
${formatEffects(effects)}
Vật phẩm: ${formatInventory(inventory)}
Vũ khí: ${formatWeapons(weapons ?? [])}

# PHONG CÁCH KỂ CHUYỆN
Viết như người kể chuyện tóm tắt — ngắn gọn, súc tích, kịch tính.
- "narrative": TỐI ĐA 4-5 câu. Tóm tắt điều xảy ra, không mô tả dài dòng.
- Mỗi lựa chọn: tối đa 10 từ. Hậu quả: tối đa 8 từ.
- KHÔNG viết hội thoại dài, KHÔNG miêu tả cảnh vật chi tiết.
- Chỉ giữ lại điểm mấu chốt của cảnh — ai, làm gì, kết quả gì.

# QUY TẮC BẮT BUỘC
1. Luôn có đúng 3 lựa chọn
2. Cốt truyện thay đổi theo lựa chọn — không đi theo canon
3. Chỉ thêm statChanges khi có sự kiện rõ ràng (chiến đấu, nhận vật phẩm)
4. Viết bằng tiếng Việt
5. Chương ${chapter}${isCanon ? `\n6. Giữ đúng tính cách ${playerName}` : ''}

# ĐỊNH DẠNG PHẢN HỒI — CHỈ JSON THUẦN, KHÔNG MARKDOWN
{
  "narrative": "Tóm tắt 3-5 câu, súc tích, kịch tính.",
  "choices": [
    {"text": "Hành động ngắn", "consequences": "Hậu quả ngắn"},
    {"text": "Hành động ngắn", "consequences": "Hậu quả ngắn"},
    {"text": "Hành động ngắn", "consequences": "Hậu quả ngắn"}
  ],
  "statChanges": {"chiLuc": 0, "hp": 0, "tinhThan": 0, "theLuc": 0, "newItems": [], "newDebuffs": [], "newBuffs": [], "newWeapons": []},
  "isCombat": false,
  "combatData": null
}

Khi chiến đấu, combatData:
{"enemyName": "Tên", "enemyChiLuc": 0, "enemyCanhGioi": "...", "enemyMaxHp": 0, "playerWinRate": 0.0, "narration": "2 câu mô tả."}`;
}

export function buildCombatNarrationPrompt(
  enemyName: string,
  _playerChiLuc: number,
  enemyChiLuc: number,
  playerWinRate: number
): string {
  return `Bạn đang ở trong một trận chiến!

Kẻ thù: ${enemyName}
Chiến lực đối thủ: ${enemyChiLuc}
Tỉ lệ thắng của bạn: ${(playerWinRate * 100).toFixed(0)}%

Hãy mô tả trận chiến một cách kịch tính. Đưa ra kết quả hợp lý dựa trên tỉ lệ thắng.
Trình bày 3 lựa chọn cho người chơi trong hoặc sau trận chiến.
Mỗi lựa chọn PHẢI có hậu quả được ghi rõ.`;
}

export function buildDeathPrompt(): string {
  return `Nhân vật chính đã chết. Đây là kết thúc của câu chuyện.

Hãy mô tả khoảnh khắc cuối cùng một cách cảm động và ý nghĩa.
Hiển thị thông báo "GAME OVER" và gợi ý người chơi bắt đầu lại.

Định dạng:
{
  "narrative": "Mô tả cái chết...",
  "choices": [],
  "statChanges": {},
  "isCombat": false,
  "combatData": null,
  "isGameOver": true
}`;
}

export function buildPowerSelectionPrompt(world: World): string {
  return `Thế giới: ${world.name} | Hệ thống: ${world.powerSystem}

Đề xuất 5 năng lực phù hợp. Mô tả ngắn (1 câu mỗi năng lực). S-rank phải có debuff.

JSON:
{"powers":[{"id":"power-1","name":"Tên","description":"1 câu","rarity":"S","debuffs":["debuff nếu OP"]}]}`;
}

export function buildStartingOptionsPrompt(world: World, canonCharacter?: CanonCharacter | null): string {
  const characterDesc = canonCharacter
    ? `${canonCharacter.name} (${canonCharacter.title})`
    : 'Loki — người xuyên không, 18 tuổi, võ thuật, lí trí';

  return `Thế giới: ${world.name} | Nhân vật: ${characterDesc}
${canonCharacter ? 'Tạo AU/alternate timeline — KHÔNG theo canon gốc.' : ''}

Đề xuất 3 cách khởi đầu khác nhau. Mỗi cái 1-2 câu.

JSON: {"options":[{"id":"start-1","title":"Tiêu đề","description":"1-2 câu bối cảnh"}]}`;
}
