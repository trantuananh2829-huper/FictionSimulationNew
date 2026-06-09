import { useState } from 'react';
import { useGameStore } from '../../state/gameStore';
import StatBar from '../ui/StatBar';
import { RARITY_COLORS, CHARACTER_THEME_COLORS, PLAYER_THEME_COLOR } from '../../data/constants';

const CHARACTER_IMAGES: Record<string, string> = {
  'naruto-uzumaki':  '/resources/images/characters/naruto.jpeg',
  'sasuke-uchiha':   '/resources/images/characters/sasuke.jpeg',
  'itachi-uchiha':   '/resources/images/characters/itachi.jpeg',
  'satoru-gojo':     '/resources/images/characters/gojo.jpeg',
  'yuji-itadori':    '/resources/images/characters/itadori.jpeg',
  'megumi-fushiguro':'/resources/images/characters/megumi.jpeg',
};
const PLAYER_IMAGE = '/resources/images/characters/player.jpeg';

interface StatsPanelProps {
  onClose?: () => void;
}

export default function StatsPanel({ onClose }: StatsPanelProps) {
  const { playerName, stats, statusEffects, inventory, weapons, selectedWorld, selectedPower, selectedCharacter, equipWeapon, unequipWeapon } = useGameStore();
  const [activeTab, setActiveTab] = useState<'stats' | 'weapons' | 'items'>('stats');

  const equippedWeapons = weapons.filter((w) => w.isEquipped);
  const weaponDmgBonus = equippedWeapons.reduce((sum, w) => sum + w.dmgBonus, 0);
  const portraitSrc = selectedCharacter && CHARACTER_IMAGES[selectedCharacter.id]
    ? CHARACTER_IMAGES[selectedCharacter.id]
    : PLAYER_IMAGE;
  
  const themeColor = selectedCharacter 
    ? CHARACTER_THEME_COLORS[selectedCharacter.id] || '#FFB703'
    : PLAYER_THEME_COLOR;

  return (
    <div className="h-full bg-deep-indigo/90 backdrop-blur-xl border-l border-white/10 overflow-y-auto">
      <div className="p-5">
        {/* Close button (mobile) */}
        {onClose && (
          <button onClick={onClose} className="lg:hidden text-mist hover:text-starlight mb-3 text-sm">
            Đóng
          </button>
        )}

        {/* Character header */}
        <div className="flex items-center gap-3 mb-4">
          <div 
            className="w-12 h-12 rounded-full overflow-hidden bg-midnight-purple border-2 flex-shrink-0"
            style={{ borderColor: themeColor }}
          >
            {portraitSrc ? (
              <img src={portraitSrc} alt={playerName} className="w-full h-full object-cover object-top" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-lg">?</div>
            )}
          </div>
          <div>
            <h3 className="text-starlight font-heading font-bold">{playerName}</h3>
            <p className="text-mist text-xs">{selectedWorld?.name}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-lg bg-midnight-purple/40 border border-white/5 mb-5">
          {(['stats', 'weapons', 'items'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-1.5 rounded-md text-xs font-medium transition-all ${
                activeTab === tab ? 'text-void-black' : 'text-mist hover:text-starlight'
              }`}
              style={activeTab === tab ? { backgroundColor: themeColor } : {}}
            >
              {tab === 'stats' ? 'Chỉ Số' : tab === 'weapons' ? `Vũ Khí${weapons.length > 0 ? ` (${weapons.length})` : ''}` : `Đồ Vật${inventory.length > 0 ? ` (${inventory.length})` : ''}`}
            </button>
          ))}
        </div>

        {/* STATS TAB */}
        {activeTab === 'stats' && (
          <>
            <div className="space-y-3 mb-6">
              <StatBar label="HP" value={stats.hp} max={stats.maxHp} color="bg-hp-green" />
              <div className="flex justify-between text-xs px-1">
                <span className="text-mist">Chiến lực</span>
                <span className="text-power-orange font-mono font-bold">
                  {stats.chiLuc}{weaponDmgBonus > 0 && <span className="text-hp-green"> +{weaponDmgBonus}</span>}
                </span>
              </div>
              <StatBar label="Tinh Thần" value={stats.tinhThan} max={100} color="bg-mental-cyan" />
              <StatBar label="Thể Lực" value={stats.theLuc} max={100} color="bg-stamina-lime" />
            </div>

            <div className="mb-5 p-3 rounded-xl bg-midnight-purple/50 border border-white/5">
              <p className="text-mist text-xs tracking-wider uppercase mb-1">Cảnh Giới</p>
              <p className="font-heading font-bold" style={{ color: themeColor }}>{stats.canhGioi}</p>
            </div>

            <div className="mb-5 p-3 rounded-xl bg-midnight-purple/50 border border-white/5">
              <p className="text-mist text-xs tracking-wider uppercase mb-1">Tuổi Thọ</p>
              <p className="font-mono" style={{ color: themeColor }}>{stats.tuoiTho} năm</p>
            </div>

            {/* Status effects */}
            {statusEffects.length > 0 && (
              <div className="mb-5">
                <p className="text-mist text-xs tracking-wider uppercase mb-2">Hiệu Ứng</p>
                <div className="flex flex-wrap gap-2">
                  {statusEffects.map((effect) => (
                    <span
                      key={effect.id}
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                        effect.type === 'buff'
                          ? 'bg-buff-blue/15 text-buff-blue border border-buff-blue/20'
                          : 'bg-hp-red/15 text-hp-red border border-hp-red/20'
                      }`}
                    >
                      {effect.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Power */}
            {selectedPower && (
              <div className="p-3 rounded-xl bg-midnight-purple/50 border border-white/5">
                <p className="text-mist text-xs tracking-wider uppercase mb-1">Năng Lực</p>
                <p className="text-starlight font-medium text-sm">{selectedPower.name}</p>
                <p className="text-mist text-xs mt-1 line-clamp-2">{selectedPower.description}</p>
              </div>
            )}
          </>
        )}

        {/* WEAPONS TAB */}
        {activeTab === 'weapons' && (
          <div>
            {weapons.length === 0 ? (
              <div className="text-center py-10 text-mist/40 text-sm">
                <p className="text-2xl mb-2">️</p>
                <p>Chưa có vũ khí nào.</p>
                <p className="text-xs mt-1">Vũ khí được thu thập trong câu chuyện.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {weapons.map((w) => {
                  const r = RARITY_COLORS[w.rarity];
                  return (
                    <div key={w.id} className={`p-3 rounded-xl border ${w.isEquipped ? 'border-royal-gold/50 bg-royal-gold/5' : 'border-white/10 bg-midnight-purple/30'}`}>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{w.icon}</span>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <p className="text-starlight text-sm font-semibold">{w.name}</p>
                              <span className={`text-xs ${r.text}`}>[{r.label}]</span>
                            </div>
                            <p className="text-power-orange text-xs">+{w.dmgBonus} Chiến Lực</p>
                            {w.specialAbility && (
                              <p className="text-mist/60 text-xs mt-0.5 italic">{w.specialAbility}</p>
                            )}
                          </div>
                        </div>
                        <button
                          onClick={() => w.isEquipped ? unequipWeapon(w.id) : equipWeapon(w.id)}
                          className={`text-xs px-2 py-1 rounded-lg flex-shrink-0 transition-colors ${
                            w.isEquipped
                              ? 'bg-royal-gold/20 text-royal-gold hover:bg-royal-gold/10'
                              : 'bg-white/5 text-mist hover:bg-white/10'
                          }`}
                        >
                          {w.isEquipped ? 'Tháo' : 'Trang bị'}
                        </button>
                      </div>
                    </div>
                  );
                })}
                {equippedWeapons.length > 0 && (
                  <p className="text-center text-xs text-mist/40 mt-1">
                    Tổng bonus: <span className="text-hp-green font-mono">+{weaponDmgBonus} CL</span>
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* ITEMS TAB */}
        {activeTab === 'items' && (
          <div>
            {inventory.length === 0 ? (
              <div className="text-center py-10 text-mist/40 text-sm">
                <p className="text-2xl mb-2"></p>
                <p>Kho đồ trống.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {inventory.map((item) => {
                  const r = RARITY_COLORS[item.rarity];
                  return (
                    <div key={item.id} className="flex items-center gap-2 p-2 rounded-lg bg-midnight-purple/30 border border-white/5">
                      <span className="text-lg">{item.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-starlight text-sm truncate">{item.name}</p>
                        {item.description && <p className="text-mist/50 text-xs truncate">{item.description}</p>}
                      </div>
                      <span className={`text-xs ${r.text} flex-shrink-0`}>[{r.label}]</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
