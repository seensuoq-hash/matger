export const SkeletonRow = ({ colCount }: { colCount: number }) => (
  <>
    {Array.from({ length: 5 }).map((_, i) => (
      <tr key={i} className="border-b border-border/50">
        {Array.from({ length: colCount }).map((_, j) => (
          <td key={j} className="px-3.5 py-3 border-r border-border/30 last:border-r-0">
            <div
              className="h-4 rounded bg-muted/60 animate-pulse"
              style={{ width: `${60 + ((j * 17 + i * 11) % 35)}%` }}
            />
          </td>
        ))}
      </tr>
    ))}
  </>
);
