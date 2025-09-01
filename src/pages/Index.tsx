import React from "react";
import { useState, useMemo } from "react";
import NavigationTabs from "@/components/navigation-tabs";
import { Trophy, Swords, Axe, Heart, Crown } from "lucide-react";
import TierSection from "@/components/ui/tier-section";
import OverallList from "@/components/ui/overall-list";
import SearchBar from "@/components/search-bar";
import ServerInfo from "@/components/server-info";

// Sample data structure - you can replace this with your database data
const samplePlayers = {
  vanilla: [],
  overall: [
    {
      name: "Hasansabbah",
      tier: 1,
      region: "TR",
      points: 180,
      avatar: "/avatars/hasansabbah.png",
      tiers: [
        { tier: 1, icon: <Trophy /> },
        { tier: 2, icon: <Swords /> },
      ],
    },
    {
      name: "leFoidA",
      tier: 2,
      region: "TR",
      points: 100,
      avatar: "/avatars/lefoida.png",
      tiers: [
        { tier: 3, icon: <Heart /> },
        { tier: 4, icon: <Crown /> },
  { tier: 5, icon: "/icons/mace.svg" },
      ],
    },
    {
      name: "DeiKırık",
      tier: 3,
      region: "TR",
      points: 240,
      avatar: "/avatars/deikirik.png",
      tiers: [
        { tier: 1, icon: <Axe /> },
        { tier: 3, icon: <Swords /> },
  { tier: 2, icon: "/icons/mace.svg" },
      ],
    },
  ],
  ltms: [],
  uhc: [],
  pot: [],
  nethop: [],
  smp: [],
  sword: [],
  axe: [],
  mace: [
    {
      name: "leFoidA",
      tier: 5,
      region: "TR",
      points: 100,
      avatar: "/avatars/lefoida.png",
      tiers: [
  { tier: 5, icon: "/icons/mace.svg" },
      ],
    },
  ],
};

const Index = () => {
  // default to overall so the overall page opens on refresh
  const [activeTab, setActiveTab] = useState("overall");
  const [searchTerm, setSearchTerm] = useState("");

  const currentPlayers = samplePlayers[activeTab as keyof typeof samplePlayers] || [];

  const filteredPlayers = useMemo(() => {
    if (!searchTerm) return currentPlayers;
    return currentPlayers.filter((player) =>
      player.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [currentPlayers, searchTerm]);

  const playersByTier = useMemo(() => {
    const tiers: { [key: number]: typeof currentPlayers } = {};
    filteredPlayers.forEach((player) => {
      if (!tiers[player.tier]) {
        tiers[player.tier] = [];
      }
      tiers[player.tier].push(player);
    });
    return tiers;
  }, [filteredPlayers]);

  return (
    <div className="min-h-screen relative">
      {/* Animated background overlay */}
      <div className="fixed inset-0 bg-gradient-background opacity-95" />
      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-border bg-card/30 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                Hititler Tier List
              </h1>
              <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
            </div>
          </div>
        </header>

        {/* Navigation */}
        <div className="container mx-auto px-4 py-6">
          <NavigationTabs activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Player Rankings */}
            <div className="lg:col-span-3">
              {activeTab === "overall" ? (
                <OverallList players={currentPlayers} />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">
                  {[1, 2, 3, 4, 5].map((tierNum) => {
                    const players = playersByTier[tierNum] || [];

                    return (
                      <TierSection
                        key={tierNum}
                        tier={tierNum}
                        title={`Tier ${tierNum}`}
                        players={players}
                      />
                    );
                  })}
                </div>
              )}

              {filteredPlayers.length === 0 && searchTerm && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">Oyuncu "{searchTerm}" bulunamadı.</p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <ServerInfo />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
