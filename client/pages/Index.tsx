import { AdminLayout } from "@/components/AdminLayout";
import {
  BarChart3,
  TrendingUp,
  Users,
  ShoppingCart,
  DollarSign,
  Package,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const stats = [
    {
      label: "Total Revenue",
      value: "$45,231.89",
      change: "+12.5%",
      isPositive: true,
      icon: DollarSign,
      bgColor: "bg-blue-50 dark:bg-blue-950",
      iconColor: "text-blue-600",
    },
    {
      label: "Total Orders",
      value: "1,234",
      change: "+8.2%",
      isPositive: true,
      icon: ShoppingCart,
      bgColor: "bg-green-50 dark:bg-green-950",
      iconColor: "text-green-600",
    },
    {
      label: "Active Products",
      value: "456",
      change: "-2.1%",
      isPositive: false,
      icon: Package,
      bgColor: "bg-purple-50 dark:bg-purple-950",
      iconColor: "text-purple-600",
    },
    {
      label: "Total Customers",
      value: "2,789",
      change: "+15.3%",
      isPositive: true,
      icon: Users,
      bgColor: "bg-orange-50 dark:bg-orange-950",
      iconColor: "text-orange-600",
    },
  ];

  const recentOrders = [
    {
      id: "#ORD-001",
      customer: "John Doe",
      product: "Wireless Headphones",
      amount: "$299.99",
      status: "Completed",
      date: "2024-02-10",
    },
    {
      id: "#ORD-002",
      customer: "Jane Smith",
      product: "Smart Watch",
      amount: "$199.99",
      status: "Pending",
      date: "2024-02-10",
    },
    {
      id: "#ORD-003",
      customer: "Mike Johnson",
      product: "USB-C Cable",
      amount: "$12.99",
      status: "Completed",
      date: "2024-02-09",
    },
    {
      id: "#ORD-004",
      customer: "Sarah Williams",
      product: "Phone Case",
      amount: "$24.99",
      status: "Shipped",
      date: "2024-02-09",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "Pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "Shipped":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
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
              Dashboard
            </h1>
            <p className="text-muted-foreground">
              Welcome back! Here's your e-commerce overview.
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-12">
          {/* Stats Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              const TrendIcon = stat.isPositive ? ArrowUp : ArrowDown;
              return (
                <div
                  key={stat.label}
                  className="admin-card p-6 flex flex-col gap-4 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">
                        {stat.label}
                      </p>
                      <h3 className="text-2xl font-bold text-foreground">
                        {stat.value}
                      </h3>
                    </div>
                    <div
                      className={`${stat.bgColor} p-3 rounded-lg flex items-center justify-center`}
                    >
                      <Icon className={`h-6 w-6 ${stat.iconColor}`} />
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendIcon
                      className={`h-4 w-4 ${
                        stat.isPositive
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    />
                    <span
                      className={`text-sm font-medium ${
                        stat.isPositive
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {stat.change}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      from last month
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Charts Section */}
          <div className="grid gap-6 lg:grid-cols-3 mb-8">
            {/* Sales Chart */}
            <div className="lg:col-span-2 admin-card p-6">
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-foreground mb-1">
                  Sales Overview
                </h2>
                <p className="text-sm text-muted-foreground">
                  Monthly revenue trend
                </p>
              </div>
              <div className="h-64 flex items-center justify-center bg-secondary/10 rounded-lg border border-border">
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground text-sm">
                    Chart visualization will render here
                  </p>
                </div>
              </div>
            </div>

            {/* Top Products */}
            <div className="admin-card p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Top Products
              </h2>
              <div className="space-y-3">
                {[
                  { name: "Wireless Headphones", sales: 234 },
                  { name: "Smart Watch", sales: 189 },
                  { name: "USB-C Cable", sales: 156 },
                  { name: "Phone Case", sales: 142 },
                ].map((product, idx) => (
                  <div key={idx} className="flex items-center justify-between pb-3 border-b border-border last:border-0">
                    <span className="text-sm font-medium text-foreground">
                      {product.name}
                    </span>
                    <span className="text-sm font-bold text-primary">
                      {product.sales}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="admin-card p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-foreground mb-1">
                  Recent Orders
                </h2>
                <p className="text-sm text-muted-foreground">
                  Latest transactions from your store
                </p>
              </div>
              <Link
              to="/admin/order-history"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2 bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors text-sm"
            >
              View All
            </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 text-left font-semibold text-foreground">
                      Order ID
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-foreground">
                      Customer
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-foreground">
                      Product
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-foreground">
                      Amount
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-foreground">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-foreground">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="border-b border-border hover:bg-secondary/30 transition-colors"
                    >
                      <td className="px-4 py-3 font-medium text-foreground">
                        {order.id}
                      </td>
                      <td className="px-4 py-3 text-foreground">
                        {order.customer}
                      </td>
                      <td className="px-4 py-3 text-foreground">
                        {order.product}
                      </td>
                      <td className="px-4 py-3 font-semibold text-foreground">
                        {order.amount}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 font-medium ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {order.date}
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
