export const EmptyState = ({
  message,
  description,
}: {
  message: string;
  description: string;
}) => (
  <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
    <div className="w-14 h-14 rounded-2xl bg-muted/30 flex items-center justify-center text-3xl">
      📭
    </div>
    <p className="font-semibold text-sm text-foreground">{message}</p>
    <p className="text-xs text-muted-foreground">{description}</p>
  </div>
);
