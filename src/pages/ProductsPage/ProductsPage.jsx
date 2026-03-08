import React, { useEffect, useState, useMemo } from "react";
import "./ProductsPage.scss";
import { api } from "../../api";
import ProductModal from "../../components/ProductModal";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create"); // "create" | "edit"
  const [editingProduct, setEditingProduct] = useState(null);

  // Подсчёт следующего ID (для локальных операций)
  const nextId = useMemo(() => {
    const maxId = products.reduce((m, p) => Math.max(m, Number(p.id) || 0), 0);
    return maxId + 1;
  }, [products]);

  // Загрузка товаров
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await api.getProducts();
      setProducts(data);
    } catch (err) {
      console.error(err);
      alert("Ошибка загрузки товаров");
    } finally {
      setLoading(false);
    }
  };

  // Открыть модалку для создания
  const openCreate = () => {
    setModalMode("create");
    setEditingProduct(null);
    setModalOpen(true);
  };

  // Открыть модалку для редактирования
  const openEdit = (product) => {
    setModalMode("edit");
    setEditingProduct(product);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingProduct(null);
  };

  // Удаление товара
  const handleDelete = async (id) => {
    const ok = window.confirm("Удалить товар?");
    if (!ok) return;
    try {
      await api.deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error(err);
      alert("Ошибка удаления товара");
    }
  };

  // Создание или редактирование товара
  const handleSubmitModal = async (payload) => {
    try {
      if (modalMode === "create") {
        const newProduct = await api.createProduct(payload);
        setProducts((prev) => [...prev, newProduct]);
      } else {
        const updatedProduct = await api.updateProduct(payload.id, payload);
        setProducts((prev) =>
          prev.map((p) => (p.id === payload.id ? updatedProduct : p))
        );
      }
      closeModal();
    } catch (err) {
      console.error(err);
      alert("Ошибка сохранения товара");
    }
  };

  return (
    <div className="page">
      <header className="header">
        <div className="header__inner">
          <div className="brand">Магазин косметики</div>
          <div className="header__right">React</div>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <div className="toolbar">
            <h1 className="title">Товары</h1>
            <button className="btn btn--primary" onClick={openCreate}>
              + Добавить товар
            </button>
          </div>

          {loading ? (
            <div className="empty">Загрузка...</div>
          ) : (
            <div className="list">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="productRow"
                  style={{
                    border: "1px solid gray",
                    padding: "10px",
                    borderRadius: "8px",
                    marginBottom: "10px",
                  }}
                >
                  <h3>{product.name}</h3>
                  <p>
                    <b>Категория:</b> {product.category}
                  </p>
                  <p>{product.description}</p>
                  <p>
                    <b>Цена:</b> {product.price} ₽
                  </p>
                  <p>
                    <b>На складе:</b> {product.stock}
                  </p>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button className="btn" onClick={() => openEdit(product)}>
                      Редактировать
                    </button>
                    <button
                      className="btn btn--danger"
                      onClick={() => handleDelete(product.id)}
                    >
                      Удалить
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <footer className="footer">
        <div className="footer__inner">© {new Date().getFullYear()} Магазин</div>
      </footer>

      <ProductModal
        open={modalOpen}
        mode={modalMode}
        initialProduct={editingProduct}
        onClose={closeModal}
        onSubmit={handleSubmitModal}
      />
    </div>
  );
}