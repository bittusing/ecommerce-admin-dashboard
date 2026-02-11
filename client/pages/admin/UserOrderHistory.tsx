import { AdminLayout } from "@/components/AdminLayout";
import { Search, Eye } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { sampleCustomers } from "@/lib/sampleData";

export default function UserOrderHistory() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCustomers = sampleCustomers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        {/* Header */}
        <div className="border-b border-border bg-card px-6 py-8 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              User Order History
            </h1>
            <p className="text-muted-foreground">
              View detailed order history for each customer
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-12">
          {/* Search */}
          <div className="mb-8 flex flex-1 gap-4">
            <div className="relative flex-1 md:max-w-xs">
              <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search customers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-border bg-card pl-10 pr-4 py-2 text-sm text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          {/* Customers Grid */}
          <div className="space-y-6">
            {filteredCustomers.map((customer) => (
              <div key={customer.id} className="admin-card overflow-hidden">
                {/* Customer Header */}
                <div className="border-b border-border bg-secondary/30 px-6 py-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {customer.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {customer.email} • {customer.phone}
                    </p>
                    <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
                      <span>Joined: {customer.joinDate}</span>
                      <span>Total Spent: ${customer.totalSpent.toFixed(2)}</span>
                      <span
                        className={`font-medium ${
                          customer.status === "Active"
                            ? "text-green-600"
                            : "text-gray-600"
                        }`}
                      >
                        {customer.status}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-primary">
                      {customer.totalOrders}
                    </div>
                    <div className="text-sm text-muted-foreground">Orders</div>
                  </div>
                </div>

                {/* Orders List */}
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="px-6 py-3 text-left font-semibold text-foreground">
                          Order ID
                        </th>
                        <th className="px-6 py-3 text-left font-semibold text-foreground">
                          Date
                        </th>
                        <th className="px-6 py-3 text-left font-semibold text-foreground">
                          Items
                        </th>
                        <th className="px-6 py-3 text-left font-semibold text-foreground">
                          Total
                        </th>
                        <th className="px-6 py-3 text-left font-semibold text-foreground">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left font-semibold text-foreground">
                          Payment
                        </th>
                        <th className="px-6 py-3 text-center font-semibold text-foreground">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {customer.orders.map((order) => {
                        const getStatusColor = (status: string) => {
                          switch (status) {
                            case "Delivered":
                              return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
                            case "Shipped":
                              return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
                            case "Processing":
                              return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
                            case "Cancelled":
                              return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
                            default:
                              return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
                          }
                        };

                        const getPaymentColor = (status: string) => {
                          switch (status) {
                            case "Paid":
                              return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
                            case "Unpaid":
                              return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
                            case "Refunded":
                              return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
                            default:
                              return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
                          }
                        };

                        return (
                          <tr
                            key={order.id}
                            className="border-b border-border hover:bg-secondary/20 transition-colors"
                          >
                            <td className="px-6 py-3 font-semibold text-primary">
                              {order.orderNumber}
                            </td>
                            <td className="px-6 py-3 text-foreground">
                              {order.createdAt}
                            </td>
                            <td className="px-6 py-3 text-foreground">
                              {order.items.length} item(s)
                            </td>
                            <td className="px-6 py-3 font-semibold text-foreground">
                              ${order.total.toFixed(2)}
                            </td>
                            <td className="px-6 py-3">
                              <span
                                className={`inline-flex items-center rounded-full px-3 py-1 font-medium ${getStatusColor(
                                  order.status
                                )}`}
                              >
                                {order.status}
                              </span>
                            </td>
                            <td className="px-6 py-3">
                              <span
                                className={`inline-flex items-center rounded-full px-3 py-1 font-medium ${getPaymentColor(
                                  order.paymentStatus
                                )}`}
                              >
                                {order.paymentStatus}
                              </span>
                            </td>
                            <td className="px-6 py-3 text-center">
                              <Link
                                to={`/admin/orders/${order.id}`}
                                className="inline-flex items-center justify-center rounded-lg p-2 hover:bg-secondary transition-colors"
                              >
                                <Eye className="h-4 w-4 text-primary" />
                              </Link>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
