import { AdminLayout } from "@/components/AdminLayout";
import { Search, AlertTriangle, TrendingUp, TrendingDown } from "lucide-react";
import { useState } from "react";
import { sampleProducts } from "@/lib/sampleData";
import { Product } from "@/lib/types";

export default function StockManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [products, setProducts] = useState(sampleProducts);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [adjustmentValue, setAdjustmentValue] = useState("");

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const lowStockProducts = products.filter((p) => p.stock < 20 && p.stock > 0);
  const outOfStockProducts = products.filter((p) => p.stock === 0);

  const handleStockAdjustment = () => {
    const value = parseInt(adjustmentValue);
    if (selectedProduct && !isNaN(value)) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === selectedProduct.id
            ? {
                ...p,
                stock: Math.max(0, p.stock + value),
                status:
                  p.stock + value === 0
                    ? "Out of Stock"
                    : p.stock + value > 0
                    ? "Active"
                    : "Out of Stock",
              }
            : p
        )
      );
      setSelectedProduct(null);
      setAdjustmentValue("");
    }
  };

  const getStockLevel = (stock: number) => {
    if (stock > 50) return "Optimal";
    if (stock > 20) return "Good";
    if (stock > 0) return "Low";
    return "Out of Stock";
  };

  const getStockLevelColor = (stock: number) => {
    if (stock > 50)
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
    if (stock > 20)
      return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
    if (stock > 0)
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
    return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
  };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        {/* Header */}
        <div className="border-b border-border bg-card px-6 py-8 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Stock Management
            </h1>
            <p className="text-muted-foreground">
              Monitor inventory levels and adjust stock quantities
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-12">
          {/* Alert Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Low Stock Alert */}
            <div className="admin-card p-6 border-l-4 border-yellow-500">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-yellow-100 dark:bg-yellow-950 rounded-lg">
                  <AlertTriangle className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Low Stock Items</p>
                  <h3 className="text-2xl font-bold text-foreground">
                    {lowStockProducts.length}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    Products with less than 20 units
                  </p>
                </div>
              </div>
            </div>

            {/* Out of Stock Alert */}
            <div className="admin-card p-6 border-l-4 border-red-500">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-red-100 dark:bg-red-950 rounded-lg">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">
                    Out of Stock Items
                  </p>
                  <h3 className="text-2xl font-bold text-foreground">
                    {outOfStockProducts.length}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    Need immediate action
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="mb-8 flex flex-1 gap-4">
            <div className="relative flex-1 md:max-w-xs">
              <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-border bg-card pl-10 pr-4 py-2 text-sm text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          {/* Adjustment Modal */}
          {selectedProduct && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="admin-card p-6 max-w-sm w-full">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Adjust Stock: {selectedProduct.name}
                </h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Current Stock
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {selectedProduct.stock} units
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Adjustment (+ or -)
                    </label>
                    <input
                      type="number"
                      value={adjustmentValue}
                      onChange={(e) => setAdjustmentValue(e.target.value)}
                      className="w-full rounded-lg border border-border bg-background px-4 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      placeholder="e.g., 10 or -5"
                      autoFocus
                    />
                  </div>
                  <div className="bg-secondary/30 p-3 rounded-lg">
                    <p className="text-sm text-muted-foreground">New Stock</p>
                    <p className="text-xl font-bold text-foreground">
                      {selectedProduct.stock +
                        (parseInt(adjustmentValue) || 0)}{" "}
                      units
                    </p>
                  </div>
                  <div className="flex gap-2 pt-4">
                    <button
                      onClick={handleStockAdjustment}
                      className="flex-1 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                    >
                      Confirm
                    </button>
                    <button
                      onClick={() => {
                        setSelectedProduct(null);
                        setAdjustmentValue("");
                      }}
                      className="flex-1 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Inventory Table */}
          <div className="admin-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-secondary/30">
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Product
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      SKU
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Current Stock
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Status
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Level
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Price
                    </th>
                    <th className="px-6 py-4 text-center font-semibold text-foreground">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((product) => (
                    <tr
                      key={product.id}
                      className={`border-b border-border hover:bg-secondary/20 transition-colors ${
                        product.stock === 0 ? "bg-red-50/30 dark:bg-red-950/30" : ""
                      } ${
                        product.stock < 20 && product.stock > 0
                          ? "bg-yellow-50/30 dark:bg-yellow-950/30"
                          : ""
                      }`}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-10 w-10 rounded object-cover"
                          />
                          <div>
                            <p className="font-medium text-foreground">
                              {product.name}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">
                        {product.sku}
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-lg font-bold text-foreground">
                          {product.stock}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 font-medium text-xs ${
                            product.status === "Active"
                              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                              : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                          }`}
                        >
                          {product.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-flex items-center rounded-full px-2 py-1 font-medium text-xs ${getStockLevelColor(
                              product.stock
                            )}`}
                          >
                            {getStockLevel(product.stock)}
                          </span>
                          {product.stock < 20 && product.stock > 0 && (
                            <TrendingDown className="h-4 w-4 text-yellow-600" />
                          )}
                          {product.stock === 0 && (
                            <TrendingDown className="h-4 w-4 text-red-600" />
                          )}
                          {product.stock > 50 && (
                            <TrendingUp className="h-4 w-4 text-green-600" />
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-foreground">
                        ${product.price.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => setSelectedProduct(product)}
                          className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90"
                        >
                          Adjust
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
