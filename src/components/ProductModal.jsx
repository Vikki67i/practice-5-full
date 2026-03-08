import React, { useEffect, useState } from "react";
import "./ProductModal.scss";

export default function ProductModal({ open, mode, initialProduct, onClose, onSubmit }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  useEffect(() => {
    if (!open) return;
    setName(initialProduct?.name ?? "");
    setCategory(initialProduct?.category ?? "");
    setDescription(initialProduct?.description ?? "");
    setPrice(initialProduct?.price != null ? String(initialProduct.price) : "");
    setStock(initialProduct?.stock != null ? String(initialProduct.stock) : "");
  }, [open, initialProduct]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedCategory = category.trim();
    const trimmedDescription = description.trim();
    const parsedPrice = Number(price);
    const parsedStock = Number(stock);

    if (!trimmedName || !trimmedCategory || !trimmedDescription) {
      alert("Заполните все поля");
      return;
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
      alert("Введите корректную цену");
      return;
    }
    if (!Number.isFinite(parsedStock) || parsedStock < 0) {
      alert("Введите корректное количество на складе");
      return;
    }

    onSubmit({
      id: initialProduct?.id,
      name: trimmedName,
      category: trimmedCategory,
      description: trimmedDescription,
      price: parsedPrice,
      stock: parsedStock,
    });
  };

  return (
    <div className="backdrop" onMouseDown={onClose}>
      <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h2>{mode === "edit" ? "Редактирование товара" : "Создание товара"}</h2>
          <button className="iconBtn" onClick={onClose}>✕</button>
        </div>
        <form className="form" onSubmit={handleSubmit}>
          <label>
            Название
            <input value={name} onChange={(e) => setName(e.target.value)} autoFocus />
          </label>
          <label>
            Категория
            <input value={category} onChange={(e) => setCategory(e.target.value)} />
          </label>
          <label>
            Описание
            <input value={description} onChange={(e) => setDescription(e.target.value)} />
          </label>
          <label>
            Цена
            <input value={price} onChange={(e) => setPrice(e.target.value)} type="number" />
          </label>
          <label>
            Кол-во на складе
            <input value={stock} onChange={(e) => setStock(e.target.value)} type="number" />
          </label>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", marginTop: "10px" }}>
            <button type="button" onClick={onClose}>Отмена</button>
            <button type="submit">{mode === "edit" ? "Сохранить" : "Создать"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}