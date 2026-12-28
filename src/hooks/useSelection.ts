import { useState } from "react";
export function useSelection(
  scope: string,
  fields: readonly { id: string; label: string }[],
) {
  const [hidden, setHidden] = useState<Record<string, string[]>>({});
  const excluded = hidden[scope] ?? [];
  const selected = fields.filter((f) => !excluded.includes(f.id));
  function toggle(id: string) {
    setHidden((previous) => {
      const ids = previous[scope] ?? [];
      return {
        ...previous,
        [scope]: ids.includes(id)
          ? ids.filter((key) => key !== id)
          : [...ids, id],
      };
    });
  }
  function setAll(checked: boolean) {
    setHidden((previous) => ({
      ...previous,
      [scope]: checked ? [] : fields.map((field) => field.id),
    }));
  }
  return { fields, selected, toggle, setAll };
}
