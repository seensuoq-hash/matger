import React from "react";
import { Check, Star } from "lucide-react";

interface ReviewItem {
  id: string;
  rating: number;
  comment?: string;
  created_at: string;
}

interface ProductDetailTabsProps {
  compat: string[];
  reviewsCount: number;
  activeTab: "details" | "compatibility" | "reviews";
  setActiveTab: (tab: "details" | "compatibility" | "reviews") => void;
  userRating: number;
  setUserRating: (rating: number) => void;
  reviewText: string;
  setReviewText: (text: string) => void;
  onSubmitReview: () => void;
  dbReviews?: ReviewItem[];
  reviewsLoading: boolean;
}

export const ProductDetailTabs: React.FC<ProductDetailTabsProps> = ({
  compat,
  reviewsCount,
  activeTab,
  setActiveTab,
  userRating,
  setUserRating,
  reviewText,
  setReviewText,
  onSubmitReview,
  dbReviews,
  reviewsLoading,
}) => {
  return (
    <div className="px-4 md:px-0 mb-10" dir="rtl">
      <div className="flex bg-muted/60 border border-border rounded-xl p-1 gap-1 max-w-md">
        {(
          [
            { key: "details", label: "المواصفات والضمان" },
            { key: "compatibility", label: "قائمة التوافق" },
            { key: "reviews", label: `التقييمات (${reviewsCount})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 text-xs font-bold py-2.5 rounded-lg transition-all ${
              activeTab === tab.key
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="py-4 md:py-6">
        {activeTab === "details" && (
          <div className="bg-card border border-border rounded-xl p-4 md:p-6 space-y-3">
            <h3 className="text-sm font-bold text-foreground mb-3">تفاصيل ومميزات القطعة</h3>
            {[
              "قطعة غيار معتمدة ومطابقة للمواصفات القياسية OEM",
              "مصنوعة من سبائك ومواد عالية المقاومة للتآكل والحرارة",
              "جاهزة للتركيب المباشر دون الحاجة لأي تعديلات",
              "ضمان استبدال معتمد لمدة سنة كاملة ضد عيوب الصناعة",
            ].map((txt) => (
              <div key={txt} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-success shrink-0 mt-0.5" />
                <p className="text-sm text-foreground">{txt}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "compatibility" && (
          <div className="bg-card border border-border rounded-xl p-4 md:p-6 space-y-3">
            <h3 className="text-sm font-bold text-foreground mb-3">
              المركبات والموديلات المتوافقة مع هذه القطعة
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {compat.map((c: string) => (
                <div
                  key={c}
                  className="flex items-center gap-2 bg-secondary/50 rounded-lg p-3 border border-border"
                >
                  <Check className="w-4 h-4 text-success shrink-0" />
                  <span className="text-xs font-semibold text-foreground">{c}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="space-y-6 max-w-2xl">
            {/* Review Submission Form */}
            <div className="bg-card border border-border rounded-xl p-4 md:p-6 space-y-4">
              <h3 className="text-sm font-bold text-foreground">أضف تقييمك للقطعة</h3>
              <div className="flex gap-1.5 mb-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button key={s} onClick={() => setUserRating(s)} type="button">
                    <Star
                      className={`w-6 h-6 transition-transform hover:scale-110 active:scale-125 ${
                        s <= userRating ? "fill-warning text-warning" : "text-muted"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                className="w-full h-24 bg-muted/40 border border-border rounded-lg p-3 text-sm outline-none resize-none focus:border-primary"
                placeholder="شاركنا تجربتك مع جودة القطعة وسرعة التركيب..."
              />
              <button
                onClick={onSubmitReview}
                disabled={userRating === 0}
                className="bg-primary text-primary-foreground text-xs font-bold px-6 py-2.5 rounded-lg hover:bg-primary/90 transition-all active:scale-95 disabled:opacity-50"
              >
                إرسال التقييم
              </button>
            </div>

            {/* Existing Customer Reviews List */}
            <div className="bg-card border border-border rounded-xl p-4 md:p-6 space-y-4">
              <h3 className="text-sm font-bold text-foreground">
                تقييمات وتجارب المشترين ({dbReviews?.length || 0})
              </h3>
              {reviewsLoading ? (
                <div className="py-6 text-center text-xs text-muted-foreground">
                  جارِ تحميل التقييمات...
                </div>
              ) : !dbReviews || dbReviews.length === 0 ? (
                <div className="py-6 text-center text-xs text-muted-foreground">
                  لا توجد تقييمات سابقة بعد. كن أول من يقيّم هذه القطعة!
                </div>
              ) : (
                <div className="divide-y divide-border space-y-3">
                  {dbReviews.map((rev) => (
                    <div key={rev.id} className="pt-3 first:pt-0 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className={`w-3.5 h-3.5 ${
                                s <= rev.rating ? "fill-warning text-warning" : "text-muted"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-[10px] text-muted-foreground font-mono">
                          {new Date(rev.created_at).toLocaleDateString("ar-YE")}
                        </span>
                      </div>
                      {rev.comment && (
                        <p className="text-xs text-foreground leading-relaxed">{rev.comment}</p>
                      )}
                      <p className="text-[10px] text-muted-foreground">عميل موثق ✓</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailTabs;
