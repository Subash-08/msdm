'use client';

import { useId, useState } from 'react';

export default function FilterCollection({ items, label }) {
  const [active, setActive] = useState('All');
  const id = useId();
  const categories = ['All', ...new Set(items.map(item => item.category))];
  const count = items.filter(item => active === 'All' || item.category === active).length;
  return (
    <div className="filter-collection">
      <div className="collection-toolbar">
        <div className="collection-filters" role="group" aria-label={label}>
          {categories.map(category => <button type="button" key={category} aria-pressed={active === category} aria-controls={id} onClick={() => setActive(category)}>{category}</button>)}
        </div>
        <p role="status">{count} {count === 1 ? 'story' : 'stories'}</p>
      </div>
      <div className="collection-grid" id={id}>
        {items.map(item => <div className="collection-item" hidden={active !== 'All' && item.category !== active} key={item.id}>{item.content}</div>)}
      </div>
    </div>
  );
}
