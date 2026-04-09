export function formatTemp(value) {
  if (typeof value !== "number" || Number.isNaN(value)) return "—";
  return `${value.toFixed(1)} °C`;
}

export function toFixedOrDash(value, digits = 0) {
  const num = Number(value);
  if (Number.isNaN(num)) return "—";
  return num.toFixed(digits);
}

export function getErrorMessage(err) {
  return (
    err?.message ||
    err?.error ||
    (typeof err === "string" ? err : null) ||
    "Something went wrong. Please try again."
  );
}