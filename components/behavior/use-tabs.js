'use client';

import { useId, useRef, useState } from 'react';

export default function useTabs(count) {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabList = useRef(null);

  function handleKeys(event) {
    let next;
    if (event.key === 'ArrowRight') next = (active + 1) % count;
    else if (event.key === 'ArrowLeft') next = (active + count - 1) % count;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = count - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabList.current.querySelectorAll('[role="tab"]')[next].focus();
  }

  return { active, setActive, id, tabList, handleKeys };
}
