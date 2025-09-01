import React, { ReactNode } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface Player {
  name: string;
  region: string;
  avatar?: string;
  points?: number;
  tiers?: Array<number | { tier: number; icon?: any }>; // list of tiers this player has; each can include an icon
  icon?: any; // optional lucide-react icon component
}

interface OverallListProps {
  players: Player[];
}

const tierBadge = (t: number | { tier: number; icon?: any }): ReactNode => {
  const base = "inline-flex items-center text-xs px-2 py-0.5 rounded-full font-medium mr-1";
  let tierNum: number | undefined;
  let IconComp: any = undefined;

  if (typeof t === "number") {
    tierNum = t;
  } else if (t && typeof t === "object") {
    if (typeof t.tier === "number") tierNum = t.tier;
    else if (typeof t.tier === "string" && /^\d+$/.test(t.tier)) tierNum = parseInt(t.tier, 10);
    IconComp = t.icon;
  }

  if (tierNum === undefined) {
    // helpful debug info if data shape is wrong
    // eslint-disable-next-line no-console
    console.warn("OverallList: malformed tier entry", t);
    return <span className={`${base} bg-red-100 text-red-800`}>T?</span>;
  }

  let colorClass = "bg-gray-100 text-gray-800";
  switch (tierNum) {
    case 1:
      colorClass = "bg-amber-300 text-amber-900";
      break;
    case 2:
  // silver-like
  colorClass = "bg-zinc-400 text-zinc-800";
      break;
    case 3:
  // bronze-like (amber/orange tone)
  colorClass = "bg-orange-500 text-amber-900";
      break;
    case 4:
  // red for Tier 4
  colorClass = "bg-red-500 text-red-800";
      break;
    case 5:
  // blue for Tier 5
  colorClass = "bg-blue-100 text-blue-800";
      break;
  }

  return (
    <span className={`${base} ${colorClass}`}>
      <span className="font-semibold">T{tierNum}</span>
      {IconComp ? (
        // support JSX element, component, or string path to SVG
        React.isValidElement(IconComp) ? (
          IconComp
        ) : typeof IconComp === "function" ? (
          <IconComp className="ml-2 h-4 w-4" />
        ) : typeof IconComp === "string" ? (
          <img src={IconComp} alt={`tier-${tierNum}-icon`} className="ml-2 h-4 w-4 object-contain" />
        ) : (
          <span className="ml-2 text-xs text-muted-foreground">{String(IconComp)}</span>
        )
      ) : null}
    </span>
  );
};

const OverallList = ({ players }: OverallListProps) => {
  const sorted = [...players].sort((a, b) => (b.points || 0) - (a.points || 0));
  const top = sorted.slice(0, 10);

  return (
    <div className="space-y-3">
      {top.map((p, idx) => (
        <div key={`${p.name}-${idx}`} className="flex items-center justify-between p-3 bg-card border border-border rounded-lg">
          <div className="flex items-center gap-3 min-w-0">
            <div className="text-lg font-bold w-6 text-center">{idx + 1}.</div>

            <Avatar className="h-10 w-10">
              {p.avatar ? (
                <AvatarImage src={p.avatar} alt={`${p.name} avatar`} />
              ) : (
                <AvatarFallback>{p.name.substring(0, 2).toUpperCase()}</AvatarFallback>
              )}
            </Avatar>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-medium truncate">{p.name}</p>
                <Badge variant="outline" className="text-xs px-2 py-0 font-medium bg-muted/50">{p.region}</Badge>
              </div>
              <div className="mt-1 flex items-center">
                {p.tiers && p.tiers.length > 0 ? (
                  p.tiers.map((t, i) => <span key={i}>{tierBadge(t)}</span>)
                ) : (
                  <span className="text-sm text-muted-foreground">No tiers</span>
                )}
              </div>
            </div>
          </div>

          <div className="text-right">
            <div className="text-sm text-muted-foreground">Points</div>
            <div className="text-lg font-bold">{p.points ?? 0}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default OverallList;
