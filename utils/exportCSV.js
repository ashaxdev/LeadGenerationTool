export function exportToCSV(data) {
  const rows = data.map((d) => [
    d.name,
    d.phone,
    d.rating,
    d.website,
  ]);

  const csv =
    "Name,Phone,Rating,Website\n" +
    rows.map((r) => r.join(",")).join("\n");

  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "leads.csv";
  a.click();
}