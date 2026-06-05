import { FormEvent, useState } from 'react';
import { Edit3, ImagePlus, PackagePlus, Save } from 'lucide-react';
import type { Product, ProductCategory } from '../../types';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { money } from './adminUtils';

type ProductManagementProps = {
  products: Product[];
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  onUpdateProduct: (product: Product) => void;
  onUpdateStock: (productId: string, stock: number) => void;
};

const categoryOptions: ProductCategory[] = ['Laptops', 'Smartphones', 'Audio', 'Wearables', 'Gaming', 'Cameras'];

type ProductFormState = {
  name: string;
  description: string;
  price: string;
  category: ProductCategory;
  stock: string;
  image: string;
  rating: string;
};

const emptyForm: ProductFormState = {
  name: '',
  description: '',
  price: '',
  category: 'Audio',
  stock: '',
  image: '',
  rating: '5'
};

export function ProductManagement({ products, onAddProduct, onUpdateProduct, onUpdateStock }: ProductManagementProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [stockDrafts, setStockDrafts] = useState<Record<string, number>>({});
  const [form, setForm] = useState<ProductFormState>(emptyForm);

  function openAddModal() {
    setEditingProduct(null);
    setForm(emptyForm);
    setModalOpen(true);
  }

  function openEditModal(product: Product) {
    setEditingProduct(product);
    setForm({
      name: product.name,
      description: product.description,
      price: String(product.price),
      category: product.category,
      stock: String(product.stock),
      image: product.image,
      rating: String(product.rating)
    });
    setModalOpen(true);
  }

  function handleImageUpload(file: File | null) {
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    setForm((current) => ({ ...current, image: previewUrl }));
  }

  function submitProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = {
      name: form.name,
      description: form.description,
      price: Number(form.price),
      category: form.category,
      stock: Number(form.stock),
      image: form.image || 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=900&q=80',
      rating: Number(form.rating) || 5,
      badge: editingProduct?.badge
    };

    if (editingProduct) onUpdateProduct({ ...payload, id: editingProduct.id });
    else onAddProduct(payload);

    setForm(emptyForm);
    setEditingProduct(null);
    setModalOpen(false);
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-900">Product Management</h2>
          <p className="text-sm text-slate-500">Add products and update live stock quantities.</p>
        </div>
        <Button onClick={openAddModal}><PackagePlus size={18} /> Add Product</Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="text-xs uppercase text-slate-500">
            <tr className="border-b border-slate-200">
              <th className="py-3">Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Current Stock</th>
              <th>Update Stock</th>
              <th>Edit</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr className="border-b border-slate-100 last:border-0" key={product.id}>
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <img className="h-14 w-14 rounded-xl object-cover" src={product.image} alt={product.name} />
                    <div>
                      <p className="font-black text-slate-900">{product.name}</p>
                      <p className="max-w-xs truncate text-slate-500">{product.description}</p>
                    </div>
                  </div>
                </td>
                <td className="font-bold text-slate-600">{product.category}</td>
                <td className="font-bold text-slate-900">{money(product.price)}</td>
                <td><span className={product.stock <= 5 ? 'font-black text-rose-600' : 'font-black text-slate-900'}>{product.stock}</span></td>
                <td>
                  <div className="flex items-center gap-2">
                    <Input
                      className="h-10 min-h-10 w-24 rounded-xl px-3"
                      type="number"
                      min={0}
                      value={stockDrafts[product.id] ?? product.stock}
                      onChange={(event) => setStockDrafts((drafts) => ({ ...drafts, [product.id]: Number(event.target.value) }))}
                    />
                    <Button className="h-10 min-h-10 rounded-xl px-3" onClick={() => onUpdateStock(product.id, stockDrafts[product.id] ?? product.stock)}>
                      <Save size={16} />
                    </Button>
                  </div>
                </td>
                <td>
                  <Button variant="secondary" className="h-10 min-h-10 rounded-xl px-3" onClick={() => openEditModal(product)}>
                    <Edit3 size={16} />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-slate-900/50 px-4">
          <form className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-soft" onSubmit={submitProduct}>
            <h3 className="text-2xl font-black text-slate-900">{editingProduct ? 'Edit Product' : 'Add Product'}</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Input required placeholder="Title" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
              <select className="min-h-12 rounded-full border border-slate-200 bg-white px-5 text-sm font-bold text-slate-900 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value as ProductCategory })}>
                {categoryOptions.map((category) => <option key={category}>{category}</option>)}
              </select>
              <Input required type="number" min={0} step="0.01" placeholder="Price" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} />
              <Input required type="number" min={0} placeholder="Initial Stock" value={form.stock} onChange={(event) => setForm({ ...form, stock: event.target.value })} />
              <Input required type="number" min={1} max={5} placeholder="Rating" value={form.rating} onChange={(event) => setForm({ ...form, rating: event.target.value })} />
              <Input placeholder="Image URL fallback" value={form.image} onChange={(event) => setForm({ ...form, image: event.target.value })} />
              <textarea className="min-h-28 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 sm:col-span-2" required placeholder="Description" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
            </div>
            <div className="mt-4 grid gap-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm font-bold text-slate-500 sm:grid-cols-[140px_1fr]">
              <div className="grid aspect-square place-items-center overflow-hidden rounded-2xl bg-white">
                {form.image ? <img className="h-full w-full object-cover" src={form.image} alt="Product preview" /> : <ImagePlus className="text-blue-600" />}
              </div>
              <label className="grid content-center gap-2">
                Upload product image
                <input className="block w-full text-sm text-slate-500 file:mr-4 file:rounded-full file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:font-black file:text-white hover:file:bg-blue-700" type="file" accept="image/*" onChange={(event) => handleImageUpload(event.target.files?.[0] ?? null)} />
                <span className="text-xs font-semibold text-slate-400">A local preview URL is saved to product state and shared with the storefront.</span>
              </label>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <Button type="button" variant="secondary" onClick={() => { setModalOpen(false); setEditingProduct(null); }}>Cancel</Button>
              <Button type="submit">{editingProduct ? 'Update Product' : 'Save Product'}</Button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
