import { AdminLayout } from "@/components/AdminLayout";
import { Plus, Search, Filter } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Products() {
  const [searchTerm, setSearchTerm] = useState("");

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      sku: "WH-001",
      category: "Electronics",
      price: "$299.99",
      stock: 45,
      status: "Active",
    },
    {
      id: 2,
      name: "Smart Watch",
      sku: "SW-002",
      category: "Wearables",
      price: "$199.99",
      stock: 32,
      status: "Active",
    },
    {
      id: 3,
      name: "USB-C Cable",
      sku: "UC-003",
      category: "Accessories",
      price: "$12.99",
      stock: 156,
      status: "Active",
    },
    {
      id: 4,
      name: "Phone Case",
      sku: "PC-004",
      category: "Accessories",
      price: "$24.99",
      stock: 0,
      status: "Out of Stock",
    },
    {
      id: 5,
      name: "Portable Charger",
      sku: "PB-005",
      category: "Electronics",
      price: "$49.99",
      stock: 21,
      status: "Active",
    },
  ];

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "Out of Stock":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        {/* Header */}
        <div className="border-b border-border bg-card px-6 py-8 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Products
            </h1>
            <p className="text-muted-foreground">
              Manage your e-commerce product catalog
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-12">
          {/* Filters and Actions */}
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-1 gap-4">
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
              <button className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors">
                <Filter className="h-4 w-4" />
                <span className="hidden sm:inline">Filter</span>
              </button>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <Plus className="h-4 w-4" />
              Add Product
            </Link>
          </div>

          {/* Products Table */}
          <div className="admin-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-secondary/30">
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Product Name
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      SKU
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Category
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Price
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Stock
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((product) => (
                    <tr
                      key={product.id}
                      className="border-b border-border hover:bg-secondary/20 transition-colors cursor-pointer"
                    >
                      <td className="px-6 py-4 font-medium text-foreground">
                        {product.name}
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">
                        {product.sku}
                      </td>
                      <td className="px-6 py-4 text-foreground">
                        {product.category}
                      </td>
                      <td className="px-6 py-4 font-semibold text-foreground">
                        {product.price}
                      </td>
                      <td className="px-6 py-4 text-foreground">
                        {product.stock}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 font-medium ${getStatusColor(
                            product.status
                          )}`}
                        >
                          {product.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {filteredProducts.length} of {products.length} products
            </p>
            <div className="flex gap-2">
              <button className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors disabled:opacity-50">
                Previous
              </button>
              <button className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
