import React, { useState } from "react";
import { useGetInvoicesQuery, useCreateInvoiceMutation, useGetProductsQuery } from "../../state/api";

const Invoices = () => {
  const { data: invoices, isLoading } = useGetInvoicesQuery(undefined);
  const { data: products } = useGetProductsQuery(undefined);
  const [createInvoice] = useCreateInvoiceMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [cart, setCart] = useState<{ productId: string; quantity: number; price: number }[]>([]);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState(1);

  const addToCart = () => {
    const product = products?.find((p: any) => p.id === selectedProduct);
    if (product) {
      setCart([...cart, { productId: product.id, quantity, price: product.price }]);
      setSelectedProduct("");
      setQuantity(1);
    }
  };

  const handleCreate = async () => {
    await createInvoice({ items: cart });
    setIsModalOpen(false);
    setCart([]);
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Invoices</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          New Invoice (Sell)
        </button>
      </div>

      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {invoices?.map((invoice: any) => (
              <tr key={invoice.id}>
                <td className="px-6 py-4 whitespace-nowrap">{invoice.id.substring(0, 8)}...</td>
                <td className="px-6 py-4 whitespace-nowrap">{new Date(invoice.createdAt).toLocaleDateString()}</td>
                <td className="px-6 py-4 whitespace-nowrap">${invoice.total.toFixed(2)}</td>
                <td className="px-6 py-4 whitespace-nowrap">{invoice.items.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-8 rounded shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">Create Invoice</h2>
            
            <div className="mb-4">
              <select
                className="w-full border p-2 mb-2"
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
              >
                <option value="">Select Product</option>
                {products?.map((p: any) => (
                  <option key={p.id} value={p.id}>
                    {p.name} (${p.price}) - Stock: {p.stock}
                  </option>
                ))}
              </select>
              <input
                type="number"
                className="w-full border p-2 mb-2"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
                min="1"
              />
              <button
                onClick={addToCart}
                className="w-full bg-blue-500 text-white py-1 rounded"
                disabled={!selectedProduct}
              >
                Add to Cart
              </button>
            </div>

            <div className="mb-4 max-h-40 overflow-y-auto">
              <h3 className="font-bold">Cart:</h3>
              {cart.map((item, idx) => {
                 const p = products?.find((p: any) => p.id === item.productId);
                 return (
                   <div key={idx} className="flex justify-between text-sm">
                     <span>{p?.name} x {item.quantity}</span>
                     <span>${(item.price * item.quantity).toFixed(2)}</span>
                   </div>
                 );
              })}
              <div className="font-bold border-t mt-2 pt-1">
                Total: ${cart.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2)}
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                onClick={handleCreate}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                disabled={cart.length === 0}
              >
                Generate Invoice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Invoices;
