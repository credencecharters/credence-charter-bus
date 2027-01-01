import { InlineText } from "@/components/ui/inline-text"

/** Below `sm` every row becomes a block with its own labels, so nothing scrolls sideways. */
function BlogTable({ columns, rows }: { columns: string[]; rows: string[][] }) {
  return (
    <table className="mt-6 w-full border-t border-border text-left max-sm:block">
      <thead className="max-sm:sr-only">
        <tr>
          {columns.map((column) => (
            <th key={column} scope="col" className="py-3 pr-6 font-semibold">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="max-sm:block">
        {rows.map(([name, ...cells]) => (
          <tr
            key={name}
            className="border-t border-border align-top max-sm:block max-sm:py-4 max-sm:first:border-t-0"
          >
            <th scope="row" className="font-semibold max-sm:block sm:py-3 sm:pr-6">
              <InlineText text={name} />
            </th>
            {cells.map((cell, index) => (
              <td key={columns[index + 1]} className="max-sm:mt-1 max-sm:block sm:py-3 sm:pr-6">
                <span className="text-muted-foreground sm:hidden">
                  {columns[index + 1]}:{" "}
                </span>
                <InlineText text={cell} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export { BlogTable }
