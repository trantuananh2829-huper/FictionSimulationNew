import { useState, useEffect } from 'react';
import type { CombatData } from '../../engine/types';
import { useGameStore } from '../../state/gameStore';
import StatBar from '../ui/StatBar';
import Button from '../ui/Button';
import { CHARACTER_THEME_COLORS, PLAYER_THEME_COLOR } from '../../data/constants';

interface BattleScreenProps {
  combatData: CombatData;
  onEnd: () => void;
}

export default function BattleScreen({ combatData, onEnd }: BattleScreenProps) {
  const { stats, updateStats, selectedCharacter } = useGameStore();
  const [phase, setPhase] = useState<'intro' | 'fight' | 'result'>('intro');
  const [playerHp, setPlayerHp] = useState(stats.hp);
  const [enemyHp, setEnemyHp] = useState(combatData.enemyMaxHp);
  
  const playerColor = selectedCharacter 
    ? CHARACTER_THEME_COLORS[selectedCharacter.id] || '#FFB703'
    : PLAYER_THEME_COLOR;

  useEffect(() => {
    // Animate battle phases with smoother transitions
    const timer1 = setTimeout(() => {
      setPhase('fight');
    }, 1500);
    const timer2 = setTimeout(() => {
      // Calculate result based on win rate
      const won = Math.random() < combatData.playerWinRate;
      if (won) {
        setEnemyHp(0);
        updateStats({ hp: Math.max(1, playerHp - 50), chiLuc: stats.chiLuc + 50 });
      } else {
        setPlayerHp(0);
        updateStats({ hp: Math.max(0, playerHp - 300) });
      }
      setPhase('result');
    }, 4000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const won = enemyHp <= 0;

  return (
    <div className="fixed inset-0 z-50 bg-void-black/95 backdrop-blur-sm flex flex-col items-center justify-center p-6 animate-battle-slide">
      {/* Title */}
      <h2 className="text-2xl font-heading font-bold text-hp-red mb-8 animate-hp-pulse">
        CHIẾN ĐẤU
      </h2>

      {/* Battle area */}
      <div className="flex items-center gap-6 md:gap-12 mb-8 w-full max-w-2xl">
        {/* Player */}
        <div className="flex-1 text-center animate-scale-in">
          <div 
            className="w-20 h-20 md:w-28 md:h-28 mx-auto rounded-full bg-midnight-purple border-2 flex items-center justify-center text-lg md:text-xl mb-3"
            style={{ borderColor: playerColor }}
          >
            L
          </div>
          <h3 className="text-starlight font-heading font-bold text-lg">Loki</h3>
          <p className="text-mist text-xs">{stats.canhGioi}</p>
          <p className="font-mono text-sm mt-1" style={{ color: playerColor }}>Chiến lực: {stats.chiLuc}</p>
        </div>

        {/* VS */}
        <div className="text-center animate-fade-in">
          <span className="text-4xl md:text-5xl font-heading font-black text-hp-red">VS</span>
          <p className="text-mist text-xs mt-2">Tỷ lệ thắng</p>
          <p className={`text-2xl font-mono font-bold ${
            combatData.playerWinRate > 0.6 ? 'text-hp-green' : combatData.playerWinRate > 0.4 ? 'text-hp-yellow' : 'text-hp-red'
          }`}>
            {(combatData.playerWinRate * 100).toFixed(0)}%
          </p>
        </div>

        {/* Enemy */}
        <div className="flex-1 text-center animate-scale-in">
          <div className="w-20 h-20 md:w-28 md:h-28 mx-auto rounded-full bg-midnight-purple border-2 border-hp-red flex items-center justify-center text-lg md:text-xl mb-3">
            Đ
          </div>
          <h3 className="text-starlight font-heading font-bold text-lg">{combatData.enemyName}</h3>
          <p className="text-mist text-xs">{combatData.enemyCanhGioi}</p>
          <p className="text-hp-red font-mono text-sm mt-1">Chiến lực: {combatData.enemyChiLuc}</p>
        </div>
      </div>

      {/* HP Bars */}
      <div className="w-full max-w-2xl space-y-4 mb-8">
        <StatBar label="HP Loki" value={playerHp} max={stats.maxHp} color="bg-hp-green" />
        <StatBar label={`HP ${combatData.enemyName}`} value={enemyHp} max={combatData.enemyMaxHp} color="bg-hp-red" />
      </div>

      {/* Combat narration */}
      <div className="w-full max-w-2xl bg-midnight-purple/50 border border-white/5 rounded-xl p-5 mb-8 min-h-[80px] animate-fade-in">
        <p className="text-starlight leading-relaxed text-sm">
          {phase === 'intro' && 'Trận chiến bắt đầu...'}
          {phase === 'fight' && combatData.narration}
          {phase === 'result' && (
            <span className={won ? 'text-hp-green' : 'text-hp-red'}>
              {won
                ? 'CHIẾN THẮNG! Bạn đã hạ gục đối thủ!'
                : 'THẤT BẠI! Bạn đã bị đánh bại...'}
            </span>
          )}
        </p>
      </div>

      {/* Result */}
      {phase === 'result' && (
        <div className="animate-scale-in">
          <Button onClick={onEnd} size="lg">
            {won ? 'Tiếp Tục' : 'Kết Thúc'}
          </Button>
        </div>
      )}
    </div>
  );
}
