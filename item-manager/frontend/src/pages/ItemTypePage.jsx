import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";

function ItemPage() {
  const [items, setItems] = useState([]);
  const [itemTypes, setItemTypes] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    stock_available: 0,
    item_type: "",
  });

  const [message, setMessage] = useState("");

  const fetchItemTypes = async () => {
    const response = await apiClient.get("/item-types/");
    setItemTypes(response.data);
  };

  const fetchItems = async () => {
    const response = await apiClient.get("/items/");
    setItems(response.data);
  };

  useEffect(() => {
    fetchItemTypes();
    fetchItems();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleCreateItem = async (event) => {
    event.preventDefault();

    if (!formData.name.trim()) {
      setMessage("Please enter item name.");
      return;
    }

    if (!formData.item_type) {
      setMessage("Please select item type.");
      return;
    }

    try {
      setMessage("");

      await apiClient.post("/items/", {
        name: formData.name,
        stock_available: Number(formData.stock_available),
        item_type: Number(formData.item_type),
      });

      setFormData({
        name: "",
        stock_available: 0,
        item_type: "",
      });

      setMessage("Item created successfully.");
      fetchItems();
    } catch (error) {
      console.error(error);
      setMessage("Failed to create item.");
    }
  };

  return (
    <section className="card">
      <h2>Items</h2>
      <p className="muted">
        Items are actual products like Laptop, Mouse, Chair, Notebook.
      </p>

      <form className="form-grid" onSubmit={handleCreateItem}>
        <input
          type="text"
          name="name"
          placeholder="Item name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="number"
          name="stock_available"
          placeholder="Opening stock"
          value={formData.stock_available}
          onChange={handleChange}
        />

        <select
          name="item_type"
          value={formData.item_type}
          onChange={handleChange}
        >
          <option value="">Select item type</option>

          {itemTypes.map((itemType) => (
            <option key={itemType.id} value={itemType.id}>
              {itemType.type_name}
            </option>
          ))}
        </select>

        <button type="submit">Add Item</button>
      </form>

      {message && <p className="message">{message}</p>}

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Item Name</th>
            <th>Type</th>
            <th>Stock Available</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.item_type_name}</td>
              <td>{item.stock_available}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default ItemPage;