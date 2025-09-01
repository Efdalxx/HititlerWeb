import { Crown, Medal, Award, Star } from "lucide-react";
import PlayerCard from "./player-card";
import { ReactNode } from "react";

interface Player {
  name: string;
  region: string;
  avatar?: string;
}

interface TierSectionProps {
  tier: number;
  title: string;
  players: Player[];
}

const getTierIcon = (tier: number): ReactNode => {
  switch (tier) {
    case 1:
      return <Crown className="h-5 w-5" />;
    case 2:
      return <Medal className="h-5 w-5" />;
    case 3:
      return <Award className="h-5 w-5" />;
    case 4:
      return <Star className="h-5 w-5" />;
    case 5:
      return <img src="/icons/mace.svg" alt="mace" className="h-5 w-5 object-contain" />;
    default:
      return <Star className="h-5 w-5" />;
  }
};

const getTierColors = (tier: number) => {
  switch (tier) {
    case 1:
      return {
        bg: "bg-gradient-tier-1",
        text: "text-tier-1",
        border: "border-tier-1/20"
      };
    case 2:
      return {
        bg: "bg-gradient-tier-2",
        text: "text-tier-2",
        border: "border-tier-2/20"
      };
    case 3:
      return {
        bg: "bg-gradient-tier-3",
        text: "text-tier-3",
        border: "border-tier-3/20"
      };
    case 4:
      return {
        bg: "bg-gradient-primary",
        text: "text-tier-4",
        border: "border-tier-4/20"
      };
    case 5:
      return {
        bg: "bg-gradient-primary",
        text: "text-tier-5",
        border: "border-tier-5/20"
      };
    default:
      return {
        bg: "bg-gradient-primary",
        text: "text-primary",
        border: "border-primary/20"
      };
  }
};

const TierSection = ({ tier, title, players }: TierSectionProps) => {
  const colors = getTierColors(tier);

  return (
    <div className={`group relative rounded-xl border-2 ${colors.border} bg-card/50 backdrop-blur-sm overflow-hidden transition-all duration-500 hover:shadow-glow hover:scale-105`}>
      {/* Tier Header */}
      <div className={`relative ${colors.bg} p-4 text-center`}>
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 flex items-center justify-center gap-2">
          <div className={`${colors.text}`}>
            {getTierIcon(tier)}
          </div>
          <h2 className={`text-lg font-bold text-white drop-shadow-md`}>
            {title}
          </h2>
        </div>
      </div>

      {/* Players List */}
      <div className="p-4">
        <div className="space-y-2">
          {players.length > 0 ? (
            players.map((player, index) => (
              <PlayerCard
                key={`${player.name}-${index}`}
                name={player.name}
                region={player.region}
                avatar={player.avatar}
              />
            ))
          ) : (
            <div className="text-center py-8">
              <div className="text-muted-foreground text-sm">
                Bu tierde oyuncu bulunmamaktadır.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TierSection;