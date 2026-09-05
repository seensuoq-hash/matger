import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Save, Globe, Loader2 } from "lucide-react";

interface StoreSocialsSectionProps {
  socials: Record<string, string>;
  onUpdateSocial: (key: string, value: string) => void;
  onSave: () => void;
  isSaving: boolean;
}

const SOCIAL_NETWORKS = [
  ["facebook", "📘", "facebook.com/..."],
  ["instagram", "📸", "instagram.com/..."],
  ["twitter", "🐦", "x.com/..."],
  ["tiktok", "🎵", "tiktok.com/..."],
] as const;

export const StoreSocialsSection = ({
  socials,
  onUpdateSocial,
  onSave,
  isSaving,
}: StoreSocialsSectionProps) => {
  return (
    <Card>
      <CardHeader className="pb-2 px-4 pt-4">
        <CardTitle className="text-xs font-semibold flex items-center gap-1.5">
          <Globe className="h-3.5 w-3.5" /> التواصل الاجتماعي
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2.5 px-4 pb-4">
        {SOCIAL_NETWORKS.map(([key, icon, ph]) => (
          <div key={key} className="flex items-center gap-2">
            <span className="text-sm shrink-0">{icon}</span>
            <Input
              placeholder={ph}
              dir="ltr"
              className="h-8 text-xs"
              value={socials[key] || ""}
              onChange={(e) => onUpdateSocial(key, e.target.value)}
            />
          </div>
        ))}
        <Button
          size="sm"
          variant="outline"
          className="gap-1 h-7 text-[11px]"
          onClick={onSave}
          disabled={isSaving}
        >
          {isSaving ? (
            <Loader2 className="h-3 w-3 animate-spin" />
          ) : (
            <Save className="h-3 w-3" />
          )}
          {isSaving ? "جاري الحفظ..." : "حفظ"}
        </Button>
      </CardContent>
    </Card>
  );
};
