export function normalizeAmountInput(text: string): string | undefined {
  const value = text.trim().replaceAll(",", "");
  if (!/^\d*(?:\.\d{0,2})?$/.test(value)) return undefined;
  return value.startsWith(".") ? "0" + value : value;
}

export function formatAmountInput(
  input: string | number | null | undefined,
  grouping: "western" | "indian" = "western",
): string {
  const value = String(input ?? "").replaceAll(",", "");
  const [whole, fraction] = value.split(".");
  if (whole.length <= 3) return value;
  if (grouping === "western")
    return (
      whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",") +
      (fraction === undefined ? "" : "." + fraction)
    );
  const prefix = whole.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return (
    prefix +
    "," +
    whole.slice(-3) +
    (fraction === undefined ? "" : "." + fraction)
  );
}
