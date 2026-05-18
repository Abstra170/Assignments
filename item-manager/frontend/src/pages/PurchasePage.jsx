import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";

function getTodayDate() {
  return new Date().toISOString().split("T")[0];
}

function PurchasePage() {
  const [items, setItems] = useState([]);
  const [purchases, setPurchases] = useState([]);

  const [purchaseDate, setPurchaseDate] = useState(getTodayDate());
  const [supplierName, setSupplierName] = useState("");
  const [note, setNote] = useState("");

  const [purchaseItems, setPurchaseItems] = useState([
    {
      item: "",
      quantity: 1,
      unit_price: "",
    },
  ]);

  const [message, setMessage] = useState("");

  const fetchItems = async () => {
    const response = await apiClient.get("/items/");
    setItems(response.data);
  };

  const fetchPurchases = async () => {
    const response = await apiClient.get("/purchases/");
    setPurchases(response.data);
  };

  useEffect(() => {
    fetchItems();
    fetchPurchases();
  }, []);

  const handlePurchaseItemChange = (index, field, value) => {
    const updatedItems = [...purchaseItems];

    updatedItems[index] = {
      ...updatedItems[index],
      [field]: value,
    };

    setPurchaseItems(updatedItems);
  };

  const addPurchaseItemRow = () => {
    setPurchaseItems((previousItems) => [
      ...previousItems,
      {
        item: "",
        quantity: 1,
        unit_price: "",
      },
    ]);
  };

  const removePurchaseItemRow = (index) => {
    if (purchaseItems.length === 1) {
      setMessage("At least one purchase item is required.");
      return;
    }

    const updatedItems = purchaseItems.filter((_, itemIndex) => itemIndex !== index);
    setPurchaseItems(updatedItems);
  };

  const handleCreatePurchase = async (event) => {
    event.preventDefault();

    if (!purchaseDate) {
      setMessage("Please select purchase date.");
      return;
    }

    const hasInvalidItem = purchaseItems.some(
      (purchaseItem) =>
        !purchaseItem.item ||
        !purchaseItem.quantity ||
        Number(purchaseItem.quantity) <= 0 ||
        !purchaseItem.unit_price
    );

    if (hasInvalidItem) {
      setMessage("Please fill all purchase item rows correctly.");
      return;
    }

    const payload = {
      purchase_date: purchaseDate,
      supplier_name: supplierName,
      note: note,
      purchase_items: purchaseItems.map((purchaseItem) => ({
        item: Number(purchaseItem.item),
        quantity: Number(purchaseItem.quantity),
        unit_price: purchaseItem.unit_price,
      })),
    };

    try {
      setMessage("");

      await apiClient.post("/purchases/", payload);

      setPurchaseDate(getTodayDate());
      setSupplierName("");
      setNote("");
      setPurchaseItems([
        {
          item: "",
          quantity: 1,
          unit_price: "",
        },
      ]);

      setMessage("Purchase created successfully. Stock updated.");

      fetchPurchases();
      fetchItems();
    } catch (error) {
      console.error(error);
      setMessage("Failed to create purchase.");
    }
  };

  return (
    <section className="card">
      <h2>Purchases</h2>
      <p className="muted">
        Create one purchase with multiple items. Stock will increase automatically.
      </p>

      <form onSubmit={handleCreatePurchase}>
        <div className="form-grid">
          <input
            type="date"
            value={purchaseDate}
            onChange={(event) => setPurchaseDate(event.target.value)}
          />

          <input
            type="text"
            placeholder="Supplier name"
            value={supplierName}
            onChange={(event) => setSupplierName(event.target.value)}
          />

          <input
            type="text"
            placeholder="Note"
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
        </div>

        <h3>Purchase Items</h3>

        <div className="purchase-items">
          {purchaseItems.map((purchaseItem, index) => (
            <div className="purchase-row" key={index}>
              <select
                value={purchaseItem.item}
                onChange={(event) =>
                  handlePurchaseItemChange(index, "item", event.target.value)
                }
              >
                <option value="">Select item</option>

                {items.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} - Stock: {item.stock_available}
                  </option>
                ))}
              </select>

              <input
                type="number"
                min="1"
                placeholder="Quantity"
                value={purchaseItem.quantity}
                onChange={(event) =>
                  handlePurchaseItemChange(index, "quantity", event.target.value)
                }
              />

              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="Unit price"
                value={purchaseItem.unit_price}
                onChange={(event) =>
                  handlePurchaseItemChange(index, "unit_price", event.target.value)
                }
              />

              <button
                type="button"
                className="danger"
                onClick={() => removePurchaseItemRow(index)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="button-row">
          <button type="button" onClick={addPurchaseItemRow}>
            + Add More Item
          </button>

          <button type="submit">Create Purchase</button>
        </div>
      </form>

      {message && <p className="message">{message}</p>}

      <h3>Purchase History</h3>

      <div className="purchase-list">
        {purchases.map((purchase) => (
          <div className="purchase-card" key={purchase.id}>
            <div className="purchase-card-header">
              <strong>Purchase #{purchase.id}</strong>
              <span>{purchase.purchase_date}</span>
            </div>

            <p>
              <strong>Supplier:</strong>{" "}
              {purchase.supplier_name || "Not provided"}
            </p>

            {purchase.note && (
              <p>
                <strong>Note:</strong> {purchase.note}
              </p>
            )}

            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Unit Price</th>
                  <th>Total</th>
                </tr>
              </thead>

              <tbody>
                {purchase.purchase_items.map((purchaseItem) => (
                  <tr key={purchaseItem.id}>
                    <td>{purchaseItem.item_name}</td>
                    <td>{purchaseItem.quantity}</td>
                    <td>{purchaseItem.unit_price}</td>
                    <td>{purchaseItem.total_price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PurchasePage;