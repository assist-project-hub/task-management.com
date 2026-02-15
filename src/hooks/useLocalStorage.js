import { useState, useCallback } from 'react';

export function useEntity(getter, setter) {
  const [value, setValue] = useState(() => getter());

  const update = useCallback(
    (v) => {
      const next = typeof v === 'function' ? v(getter()) : v;
      setter(next);
      setValue(next);
    },
    [getter, setter]
  );

  return [value, update];
}
