import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Edit, Check } from "lucide-react";
import { StoreAccount } from "@/data/yemenData";
import { toast } from "sonner";

interface StoreAccountsAdminTabProps {
  exchanges: any[];
  accounts: StoreAccount[];
  onUpdateAccounts: (updated: StoreAccount[]) => void;
}

export const StoreAccountsAdminTab: React.FC<StoreAccountsAdminTabProps> = ({
  exchanges,
  accounts,
  onUpdateAccounts,
}) => {
  const [editingExchange, setEditingExchange] = useState<string | null>(null);
  const [accountNameInput, setAccountNameInput] = useState("");
  const [accountNumInput, setAccountNumInput] = useState("");
  const [phoneInput, setPhoneInput] = useState("");

  return (
    <Card>
      <CardHeader className="pb-1 px-3 pt-2 flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-[11px] font-semibold">
            حسابات الصرافات الرسمية ({exchanges.length})
          </CardTitle>
          <p className="text-[10px] text-muted-foreground">
            أرقام حسابات المتجر المعتمدة لتحويل العملاء عند الدفع عبر الصرافات
          </p>
        </div>
      </CardHeader>
      <CardContent className="space-y-2 px-3 pb-3">
        {exchanges.map((exchange) => {
          const account = accounts.find((a) => a.exchangeId === exchange.id);
          const isEditingThis = editingExchange === exchange.id;
          return (
            <div key={exchange.id} className="p-2.5 rounded-xl border border-border bg-card space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="text-lg">{exchange.logo}</span>
                  <span className="text-xs font-bold text-foreground">{exchange.name}</span>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 px-2 text-[10px] gap-1 text-primary hover:text-primary"
                  onClick={() => {
                    if (isEditingThis) {
                      setEditingExchange(null);
                    } else {
                      setEditingExchange(exchange.id);
                      setAccountNameInput(account?.accountName || "");
                      setAccountNumInput(account?.accountNumber === "—" ? "" : account?.accountNumber || "");
                      setPhoneInput(account?.phone || "");
                    }
                  }}
                >
                  <Edit className="w-3 h-3" />
                  {isEditingThis ? "إلغاء" : "تعديل"}
                </Button>
              </div>

              {isEditingThis ? (
                <div className="p-2 bg-muted/40 rounded-lg space-y-2 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <Label className="text-[10px]">اسم الحساب / المؤسسة</Label>
                      <Input
                        value={accountNameInput}
                        onChange={(e) => setAccountNameInput(e.target.value)}
                        className="h-7 text-xs mt-1"
                        placeholder="اسم الحساب..."
                      />
                    </div>
                    <div>
                      <Label className="text-[10px]">رقم الحساب لدى الصرافة</Label>
                      <Input
                        value={accountNumInput}
                        onChange={(e) => setAccountNumInput(e.target.value)}
                        className="h-7 text-xs font-mono mt-1"
                        dir="ltr"
                        placeholder="أدخل رقم الحساب..."
                      />
                    </div>
                    <div>
                      <Label className="text-[10px]">رقم هاتف الحوالة</Label>
                      <Input
                        value={phoneInput}
                        onChange={(e) => setPhoneInput(e.target.value)}
                        className="h-7 text-xs font-mono mt-1"
                        dir="ltr"
                        placeholder="7XXXXXXXX"
                      />
                    </div>
                  </div>
                  <Button
                    size="sm"
                    className="h-7 text-[11px] gap-1 w-full"
                    onClick={() => {
                      const existing = accounts.find((acc) => acc.exchangeId === exchange.id);
                      const next: StoreAccount = {
                        exchangeId: exchange.id,
                        accountName: accountNameInput.trim(),
                        accountNumber: accountNumInput.trim() || "—",
                        phone: phoneInput.trim(),
                      };
                      const updated = existing
                        ? accounts.map((acc) => (acc.exchangeId === exchange.id ? next : acc))
                        : [...accounts, next];
                      onUpdateAccounts(updated);
                      toast.success(`تم حفظ حساب ${exchange.name} بنجاح`);
                      setEditingExchange(null);
                    }}
                  >
                    <Check className="w-3 h-3" /> حفظ التعديلات
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-1.5 text-[10px] p-1.5 rounded-lg bg-muted/30">
                  <div>
                    <p className="text-muted-foreground">اسم الحساب</p>
                    <p className="font-medium text-foreground">{account?.accountName || "غير مضبوط"}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">رقم الحساب</p>
                    <p className="font-mono font-bold text-foreground" dir="ltr">
                      {account?.accountNumber || "—"}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
};

export default StoreAccountsAdminTab;
