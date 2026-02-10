function ItemList({ items, onRemoveItem }) {
  return (
    <ul className="item-list">
      {items.map((item) => (
        <li
          key={item.id}
          className="item"
          onClick={() => onRemoveItem(item.id)}
        >
          {item.text}
        </li>
      ))}
    </ul>
  );
}

export default ItemList;
