export const SkeletonRow = ({ colCount }: { colCount: number }) => (
  <>
    {Array.from({ length: 6 }).map((_, i) => (
      <tr key={i} className="border-b border-border/50">
        {Array.from({ length: colCount }).map((_, j) => (
          <td key={j} className="px-3 py-3 border-r border-border/30 last:border-r-0">
            <div
              className="h-4 rounded bg-muted/60 animate-pulse"
              style={{ width: `${55 + (j * 13 + i * 7) % 40}%` }}
            />
          </td>
        ))}
      </tr>
    ))}
  </>
);

export const MobileCardSkeleton = () => (
  <>
    {Array.from({ length: 4 }).map((_, i) => (
      <div key={i} className="rounded-xl border border-border/60 bg-card p-3.5 space-y-2">
        <div className="h-4 rounded bg-muted/60 animate-pulse w-2/3" />
        <div className="h-3 rounded bg-muted/60 animate-pulse w-1/2" />
        <div className="h-3 rounded bg-muted/60 animate-pulse w-1/3" />
      </div>
    ))}
  </>
);
