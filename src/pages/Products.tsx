import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  Grid, 
  List, 
  AlertTriangle,
  X
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

interface ProductItem {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
  sku: string;
}

export const Products: React.FC = () => {
  const { showToast } = useToast();

  const [products, setProducts] = useState<ProductItem[]>([
    { id: '1', name: 'Wireless Ergonomic Mouse', category: '电子外设', price: 59, stock: 24, image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=300&q=80', sku: 'MS-WRLS-88' },
    { id: '2', name: 'RGB Backlit Mechanical Keyboard', category: '电子外设', price: 129, stock: 8, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=300&q=80', sku: 'KB-MECH-44' },
    { id: '3', name: 'Active Noise Canceling Headphones', category: '数码配件', price: 299, stock: 15, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=300&q=80', sku: 'HP-ANC-92' },
    { id: '4', name: '4K Ultra-Wide USB-C Monitor', category: '数码配件', price: 499, stock: 3, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=300&q=80', sku: 'MN-4K-USB-C' },
    { id: '5', name: 'USB-C Multiport Hub Adapter', category: '数码配件', price: 45, stock: 50, image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?auto=format&fit=crop&w=300&q=80', sku: 'HB-USB-C-8P' },
    { id: '6', name: 'Premium Leather Desk Mat', category: '办公家居', price: 35, stock: 12, image: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&w=300&q=80', sku: 'DM-LTHR-SM' }
  ]);

  // Filters & Layout states
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [maxPrice, setMaxPrice] = useState(600);
  const [layoutMode, setLayoutMode] = useState<'grid' | 'list'>('grid');

  // Modal states
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState<string | null>(null);

  // Form states
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState('');
  const [formPrice, setFormPrice] = useState(0);
  const [formStock, setFormStock] = useState(0);
  const [formSku, setFormSku] = useState('');
  const [formImage, setFormImage] = useState('');

  const categories = ['all', '电子外设', '数码配件', '办公家居'];

  // Filtered Products list
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchSearch = product.name.toLowerCase().includes(search.toLowerCase()) || 
                          product.sku.toLowerCase().includes(search.toLowerCase());
      const matchCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchPrice = product.price <= maxPrice;
      return matchSearch && matchCategory && matchPrice;
    });
  }, [products, search, selectedCategory, maxPrice]);

  // Open modal for adding
  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormName('');
    setFormCategory('电子外设');
    setFormPrice(29);
    setFormStock(20);
    setFormSku(`SKU-${Math.floor(Math.random() * 90000) + 10000}`);
    setFormImage('');
    setModalOpen(true);
  };

  // Open modal for editing
  const handleOpenEdit = (p: ProductItem) => {
    setEditingProduct(p);
    setFormName(p.name);
    setFormCategory(p.category);
    setFormPrice(p.price);
    setFormStock(p.stock);
    setFormSku(p.sku);
    setFormImage(p.image);
    setModalOpen(true);
  };

  // Save product
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formCategory.trim() || !formSku.trim()) {
      showToast('请填写所有的必填项', 'warning');
      return;
    }
    if (formPrice <= 0 || formStock < 0) {
      showToast('请输入有效的价格与库存数量', 'warning');
      return;
    }

    const defaultImage = formImage.trim() || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=300&q=80';

    if (editingProduct) {
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? {
        ...p,
        name: formName,
        category: formCategory,
        price: Number(formPrice),
        stock: Number(formStock),
        sku: formSku,
        image: defaultImage
      } : p));
      showToast('商品信息已成功修改', 'success');
    } else {
      const newProduct: ProductItem = {
        id: Math.random().toString(36).substring(2, 9),
        name: formName,
        category: formCategory,
        price: Number(formPrice),
        stock: Number(formStock),
        sku: formSku,
        image: defaultImage
      };
      setProducts(prev => [...prev, newProduct]);
      showToast(`已成功录入商品 "${formName}"`, 'success');
    }
    setModalOpen(false);
  };

  // Delete click
  const handleDeleteClick = (id: string) => {
    setDeleteConfirmOpen(id);
  };

  const handleConfirmDelete = () => {
    if (deleteConfirmOpen) {
      const prodToDelete = products.find(p => p.id === deleteConfirmOpen);
      setProducts(prev => prev.filter(p => p.id !== deleteConfirmOpen));
      showToast(`商品 "${prodToDelete?.name || ''}" 已下架并删除`, 'success');
      setDeleteConfirmOpen(null);
    }
  };

  return (
    <>
      <div className="products-header flex-between">
        <div>
          <h1 style={{ margin: 0, fontSize: '28px' }}>产品管理</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
            在此可以轻松管理在售的商品目录、修改商品价格并追踪库存是否充足。
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={16} />
          <span>录入商品</span>
        </button>
      </div>

      {/* Advanced Filters Block */}
      <div className="card catalog-filters flex-between">
        {/* Left Side: Search & Price Range */}
        <div className="filters-left">
          <div className="search-box">
            <Search size={16} className="search-box-icon" />
            <input 
              type="text" 
              placeholder="搜索商品名或 SKU..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-box-input"
            />
          </div>

          <div className="price-slider-group">
            <span className="slider-label">最高售价: <strong>${maxPrice}</strong></span>
            <input 
              type="range" 
              min="0" 
              max="1000" 
              step="10"
              value={maxPrice} 
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="price-range-slider"
            />
          </div>
        </div>

        {/* Right Side: Category select & layout toggle */}
        <div className="filters-right">
          <div className="category-tabs">
            {categories.map(cat => (
              <button 
                key={cat}
                className={`tab-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat === 'all' ? '全部' : cat}
              </button>
            ))}
          </div>

          <div className="layout-toggle flex-between">
            <button 
              className={`toggle-btn ${layoutMode === 'grid' ? 'active' : ''}`}
              onClick={() => setLayoutMode('grid')}
              title="卡片网格布局"
            >
              <Grid size={16} />
            </button>
            <button 
              className={`toggle-btn ${layoutMode === 'list' ? 'active' : ''}`}
              onClick={() => setLayoutMode('list')}
              title="常规列表布局"
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Catalog Render list */}
      {layoutMode === 'grid' ? (
        <div className="products-grid anim-fade-in">
          {filteredProducts.length === 0 ? (
            <div className="card empty-catalog flex-center" style={{ gridColumn: '1 / -1' }}>
              <span className="empty-text">当前无可售卖的商品</span>
            </div>
          ) : (
            filteredProducts.map(p => (
              <div key={p.id} className="card product-card anim-scale-up">
                <div className="product-card-img-box">
                  <img src={p.image} alt={p.name} className="product-card-img" />
                  <span className="product-category-tag">{p.category}</span>
                  {p.stock <= 5 && (
                    <span className="low-stock-alert flex-center" title="当前库存紧缺，请尽快补货">
                      <AlertTriangle size={12} />
                      <span>库存低: {p.stock}</span>
                    </span>
                  )}
                </div>
                <div className="product-card-info">
                  <div className="product-sku">{p.sku}</div>
                  <h3 className="product-name" title={p.name}>{p.name}</h3>
                  
                  <div className="product-price-row flex-between">
                    <span className="product-price">${p.price}</span>
                    <span className="product-stock-desc">库存: <strong>{p.stock}</strong> 件</span>
                  </div>

                  <div className="product-card-actions flex-between">
                    <button className="btn btn-outline" onClick={() => handleOpenEdit(p)} style={{ flex: 1 }}>
                      <Edit size={14} />
                      <span>编辑</span>
                    </button>
                    <button className="btn-icon delete-action-btn" onClick={() => handleDeleteClick(p.id)} style={{ color: 'var(--danger)', marginLeft: '8px' }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        /* List Mode Table layout */
        <div className="card table-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="table-responsive">
            <table className="products-table">
              <thead>
                <tr>
                  <th>商品名称</th>
                  <th>SKU 编码</th>
                  <th>类目</th>
                  <th>价格</th>
                  <th>库存数量</th>
                  <th style={{ textAlign: 'right' }}>操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.length === 0 ? (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                      没有找到符合条件的商品
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map(p => (
                    <tr key={p.id}>
                      <td className="product-list-cell">
                        <img src={p.image} alt={p.name} className="table-prod-img" />
                        <div>
                          <span className="table-prod-name">{p.name}</span>
                        </div>
                      </td>
                      <td style={{ fontFamily: 'monospace' }}>{p.sku}</td>
                      <td>{p.category}</td>
                      <td style={{ fontWeight: '600' }}>${p.price}</td>
                      <td>
                        <span className={`badge ${p.stock <= 5 ? 'badge-danger' : 'badge-success'}`}>
                          {p.stock <= 5 ? `低库存: ${p.stock}` : `充足: ${p.stock}`}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div className="actions-cell">
                          <button className="btn-icon" onClick={() => handleOpenEdit(p)} title="编辑商品">
                            <Edit size={14} />
                          </button>
                          <button className="btn-icon delete-action-btn" onClick={() => handleDeleteClick(p.id)} title="下架商品">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Edit/Add Overlay Modal */}
      {modalOpen && (
        <div className="modal-overlay flex-center">
          <div className="modal-card anim-scale-up">
            <div className="modal-header flex-between">
              <h2>{editingProduct ? '编辑商品属性' : '录入新商品'}</h2>
              <button className="btn-icon close-modal-btn" onClick={() => setModalOpen(false)}>
                <X size={16} />
              </button>
            </div>
            
            <form onSubmit={handleSaveProduct} className="modal-form">
              <div className="form-group">
                <label className="form-label">商品名称 <span style={{ color: 'var(--danger)' }}>*</span></label>
                <input 
                  type="text" 
                  className="input-field" 
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="请输入商品名称，如: Ultra Wide Desk Map"
                />
              </div>

              <div className="form-group">
                <label className="form-label">SKU 编码 <span style={{ color: 'var(--danger)' }}>*</span></label>
                <input 
                  type="text" 
                  className="input-field" 
                  value={formSku}
                  onChange={(e) => setFormSku(e.target.value)}
                  placeholder="SKU-XXXX-XX"
                />
              </div>

              <div className="form-row flex-between" style={{ gap: '16px' }}>
                <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                  <label className="form-label">类目</label>
                  <select 
                    className="input-field"
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                  >
                    <option value="电子外设">电子外设</option>
                    <option value="数码配件">数码配件</option>
                    <option value="办公家居">办公家居</option>
                  </select>
                </div>

                <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                  <label className="form-label">单价 ($) <span style={{ color: 'var(--danger)' }}>*</span></label>
                  <input 
                    type="number" 
                    className="input-field" 
                    value={formPrice}
                    onChange={(e) => setFormPrice(Number(e.target.value))}
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginTop: '16px' }}>
                <label className="form-label">库存数量 <span style={{ color: 'var(--danger)' }}>*</span></label>
                <input 
                  type="number" 
                  className="input-field" 
                  value={formStock}
                  onChange={(e) => setFormStock(Number(e.target.value))}
                />
              </div>

              <div className="form-group">
                <label className="form-label">产品配图 URL (可选)</label>
                <input 
                  type="text" 
                  className="input-field" 
                  value={formImage}
                  onChange={(e) => setFormImage(e.target.value)}
                  placeholder="https://images.unsplash.com/photo-..."
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>取消</button>
                <button type="submit" className="btn btn-primary">录入保存</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmOpen && (
        <div className="modal-overlay flex-center">
          <div className="modal-card confirm-modal anim-scale-up">
            <h2 style={{ fontSize: '18px', color: 'var(--danger)' }}>确定要下架并删除该商品吗？</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', margin: '12px 0 24px' }}>
              下架商品会导致商城前台买家无法继续下单，且商品数据将会彻底丢失。
            </p>
            <div className="modal-actions" style={{ justifyContent: 'flex-end' }}>
              <button className="btn btn-outline" onClick={() => setDeleteConfirmOpen(null)}>取消</button>
              <button className="btn btn-primary" style={{ backgroundColor: 'var(--danger)' }} onClick={handleConfirmDelete}>
                确认下架
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .products-header {
          margin-bottom: 8px;
        }

        /* Filter layout styles */
        .catalog-filters {
          flex-direction: column;
          gap: 16px;
          padding: 16px 20px;
        }
        @media (min-width: 1024px) {
          .catalog-filters {
            flex-direction: row;
          }
        }
        
        .filters-left {
          display: flex;
          align-items: center;
          gap: 20px;
          width: 100%;
        }
        @media (min-width: 1024px) {
          .filters-left {
            width: auto;
          }
        }
        .price-slider-group {
          display: flex;
          flex-direction: column;
          gap: 4px;
          min-width: 160px;
        }
        .slider-label {
          font-size: 11px;
          color: var(--text-secondary);
        }
        .price-range-slider {
          -webkit-appearance: none;
          width: 100%;
          height: 6px;
          background: var(--border-color);
          border-radius: 3px;
          outline: none;
          cursor: pointer;
        }
        .price-range-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--primary);
          cursor: pointer;
          transition: transform 0.1s;
        }
        .price-range-slider::-webkit-slider-thumb:hover {
          transform: scale(1.2);
        }

        .filters-right {
          display: flex;
          align-items: center;
          gap: 16px;
          width: 100%;
          justify-content: flex-end;
        }
        @media (min-width: 1024px) {
          .filters-right {
            width: auto;
          }
        }

        /* Category Tabs */
        .category-tabs {
          display: flex;
          background-color: var(--secondary);
          padding: 4px;
          border-radius: 8px;
        }
        .tab-btn {
          border: none;
          background: none;
          padding: 6px 12px;
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          cursor: pointer;
          border-radius: 6px;
          transition: all 0.2s;
        }
        .tab-btn:hover {
          color: var(--text-primary);
        }
        .tab-btn.active {
          background-color: var(--bg-card);
          color: var(--primary);
          box-shadow: var(--shadow-sm);
        }

        /* Layout Mode toggle */
        .layout-toggle {
          background-color: var(--secondary);
          padding: 4px;
          border-radius: 8px;
          gap: 2px;
        }
        .toggle-btn {
          border: none;
          background: none;
          width: 30px;
          height: 30px;
          border-radius: 6px;
          color: var(--text-muted);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .toggle-btn:hover {
          color: var(--text-primary);
        }
        .toggle-btn.active {
          background-color: var(--bg-card);
          color: var(--primary);
          box-shadow: var(--shadow-sm);
        }

        /* Grid View Layout list */
        .products-grid {
          display: grid;
          grid-template-columns: repeat(1, minmax(0, 1fr));
          gap: 20px;
        }
        @media (min-width: 640px) {
          .products-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (min-width: 1024px) {
          .products-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        .product-card {
          padding: 0;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .product-card-img-box {
          height: 180px;
          position: relative;
          background-color: var(--secondary);
          overflow: hidden;
        }
        .product-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s;
        }
        .product-card:hover .product-card-img {
          transform: scale(1.08);
        }
        .product-category-tag {
          position: absolute;
          top: 12px;
          left: 12px;
          background-color: rgba(255,255,255,0.9);
          backdrop-filter: blur(4px);
          color: #0f172a;
          font-size: 11px;
          font-weight: 600;
          padding: 3px 8px;
          border-radius: 4px;
        }
        [data-theme="dark"] .product-category-tag {
          background-color: rgba(18, 19, 26, 0.85);
          color: #f1f5f9;
        }
        .low-stock-alert {
          position: absolute;
          top: 12px;
          right: 12px;
          background-color: var(--danger);
          color: white;
          font-size: 11px;
          font-weight: 600;
          padding: 3px 8px;
          border-radius: 4px;
          gap: 4px;
        }

        .product-card-info {
          padding: 20px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .product-sku {
          font-family: monospace;
          font-size: 11px;
          color: var(--text-muted);
          margin-bottom: 6px;
        }
        .product-name {
          font-size: 16px;
          font-weight: 600;
          line-height: 1.4;
          margin-bottom: 12px;
          color: var(--text-primary);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .product-price-row {
          margin-bottom: 20px;
        }
        .product-price {
          font-size: 20px;
          font-weight: 700;
          color: var(--primary);
        }
        .product-stock-desc {
          font-size: 12px;
          color: var(--text-secondary);
        }

        /* List Mode details */
        .products-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-size: 13px;
        }
        .products-table th {
          padding: 16px 20px;
          border-bottom: 2px solid var(--border-color);
          color: var(--text-secondary);
          font-weight: 600;
          background-color: var(--secondary);
        }
        .products-table td {
          padding: 16px 20px;
          border-bottom: 1px solid var(--border-color);
          color: var(--text-primary);
        }
        .product-list-cell {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .table-prod-img {
          width: 44px;
          height: 44px;
          border-radius: 6px;
          object-fit: cover;
          background-color: var(--border-color);
        }
        .table-prod-name {
          font-weight: 600;
        }
      `}</style>
    </>
  );
};
export default Products;
