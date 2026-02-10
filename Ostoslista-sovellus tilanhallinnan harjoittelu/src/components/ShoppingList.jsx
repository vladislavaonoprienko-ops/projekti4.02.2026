import { useState } from "react";
import AddItemForm from "./AddItemForm";
import ItemList from "./ItemList";

function ShoppingList() {
  const [items, setItems] = useState([]);

  const addItem = (text) => {
    const newItem = {
      id: crypto.randomUUID(),
      text: text,
    };
    setItems([...items, newItem]);
  };

  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div>
      <AddItemForm onAddItem={addItem} />
      <ItemList items={items} onRemoveItem={removeItem} />
    </div>
  );
}

export default ShoppingList;
