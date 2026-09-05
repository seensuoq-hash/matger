import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Truck, Edit, Save } from "lucide-react";

interface DeliveryZonesTabProps {
  zones: any[];
  onSaveZone: (zoneId: string, form: { fee: string; freeAbove: string; estimatedDays: string }) => Promise<void>;
  isSaving: boolean;
}

export const DeliveryZonesTab: React.FC<DeliveryZonesTabProps> = ({
  zones,
  onSaveZone,
  isSaving,
}) => {
  const [editZone, setEditZone] = useState<string | null>(null);
  const [zoneForm, setZoneForm] = useState({ fee: "", freeAbove: "", estimatedDays: "" });

  const openEditZone = (zoneId: string) => {
    const zone = zones.find((z) => z.id === zoneId);
    if (!zone) return;
    setZoneForm({
      fee: String(zone.fee),
      freeAbove: String(zone.free_above || 500),
      estimatedDays: zone.estimated_days || "1-3",
    });
    setEditZone(zoneId);
  };

  const handleSave = async () => {
    if (!editZone) return;
    await onSaveZone(editZone, zoneForm);
    setEditZone(null);
  };

  return (
    <div className="space-y-3">
      <Card>
        <CardHeader className="pb-1 px-3 pt-2">
          <CardTitle className="text-[11px] font-semibold">مناطق التوصيل ({zones.length})</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-right text-[11px]">المدينة</TableHead>
                  <TableHead className="text-right text-[11px]">الرسوم</TableHead>
                  <TableHead className="text-right hidden sm:table-cell text-[11px]">مجاني فوق</TableHead>
                  <TableHead className="text-right hidden md:table-cell text-[11px]">المدة</TableHead>
                  <TableHead className="text-right w-12 text-[11px]">تعديل</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {zones.map((zone) => (
                  <TableRow key={zone.id}>
                    <TableCell className="py-2">
                      <p className="text-xs font-medium text-foreground">{zone.city}</p>
                      <p className="text-[9px] text-muted-foreground">{(zone.areas || []).length} مناطق</p>
                    </TableCell>
                    <TableCell className="text-xs font-semibold text-foreground py-2">
                      {Number(zone.fee).toFixed(2)} ر.س
                    </TableCell>
                    <TableCell className="hidden sm:table-cell text-[10px] text-muted-foreground py-2">
                      {Number(zone.free_above).toFixed(2)} ر.س
                    </TableCell>
                    <TableCell className="hidden md:table-cell py-2">
                      <span className="text-[10px] text-muted-foreground">{zone.estimated_days} أيام</span>
                    </TableCell>
                    <TableCell className="py-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => openEditZone(zone.id)}
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={!!editZone} onOpenChange={() => setEditZone(null)}>
        <DialogContent className="max-w-xs" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-sm">تعديل منطقة التوصيل</DialogTitle>
          </DialogHeader>
          {editZone &&
            (() => {
              const zone = zones.find((z) => z.id === editZone);
              if (!zone) return null;
              return (
                <div className="space-y-3">
                  <div className="text-center p-2 rounded-lg bg-muted/50">
                    <Truck className="h-6 w-6 text-primary mx-auto mb-1" />
                    <p className="text-xs font-bold text-foreground">{zone.city}</p>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[11px]">رسوم التوصيل (ر.س)</Label>
                    <Input
                      type="number"
                      className="h-8 text-xs"
                      value={zoneForm.fee}
                      onChange={(e) => setZoneForm((f) => ({ ...f, fee: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[11px]">مجاني فوق (ر.س)</Label>
                    <Input
                      type="number"
                      className="h-8 text-xs"
                      value={zoneForm.freeAbove}
                      onChange={(e) => setZoneForm((f) => ({ ...f, freeAbove: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[11px]">المدة المتوقعة</Label>
                    <Input
                      className="h-8 text-xs"
                      value={zoneForm.estimatedDays}
                      onChange={(e) => setZoneForm((f) => ({ ...f, estimatedDays: e.target.value }))}
                    />
                  </div>
                  <Button
                    className="w-full gap-1 h-8 text-xs"
                    onClick={handleSave}
                    disabled={isSaving}
                  >
                    <Save className="h-3.5 w-3.5" />
                    {isSaving ? "جاري الحفظ..." : "حفظ"}
                  </Button>
                </div>
              );
            })()}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DeliveryZonesTab;
