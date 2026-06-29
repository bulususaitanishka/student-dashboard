function escapeCsvValue(value) {
  if (value === null || value === undefined) {
    return "";
  }

  const stringValue = String(value);
  const shouldEscape =
    stringValue.includes(",") ||
    stringValue.includes('"') ||
    stringValue.includes("\n");

  if (!shouldEscape) {
    return stringValue;
  }

  return `"${stringValue.replaceAll('"', '""')}"`;
}

export function convertRowsToCsv(rows, columns) {
  const headers = columns.map((column) => escapeCsvValue(column.header)).join(",");

  const body = rows
    .map((row) =>
      columns
        .map((column) => {
          const value =
            typeof column.accessor === "function"
              ? column.accessor(row)
              : row[column.accessor ?? column.key];

          return escapeCsvValue(value);
        })
        .join(",")
    )
    .join("\n");

  return `${headers}\n${body}`;
}

export function downloadCsv(filename, rows, columns) {
  const csvContent = convertRowsToCsv(rows, columns);
  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const downloadLink = document.createElement("a");

  downloadLink.href = url;
  downloadLink.download = filename.endsWith(".csv") ? filename : `${filename}.csv`;
  downloadLink.click();

  URL.revokeObjectURL(url);
}