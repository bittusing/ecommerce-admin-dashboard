import { AdminLayout } from "@/components/AdminLayout";
import { ArrowLeft, Package, Truck, CheckCircle, Clock } from "lucide-react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { sampleCustomers } from "@/lib/sampleData";

export default function OrderTracking() {
  const { id } = useParams();

  // Find order across all customers
  let order = null;
  for (const customer of sampleCustomers) {
    const foundOrder = customer.orders.find((o) => o.id === id);
    if (foundOrder) {
      order = { ...foundOrder, customerName: customer.name };
      break;
    }
  }

  if (!order) {
    return (
      <AdminLayout>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">
              Order not found
            </h1>
            <Link
              to="/admin/orders"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Orders
            </Link>
          </div>
        </div>
      </AdminLayout>
    );
  }

  const steps = [
    {
      id: 1,
      title: "Order Placed",
      description: "Your order has been placed",
      date: order.createdAt,
      completed: true,
      icon: Package,
    },
    {
      id: 2,
      title: "Processing",
      description: "We are preparing your order",
      date: order.updatedAt,
      completed: ["Processing", "Shipped", "Delivered"].includes(
        order.status
      ),
      icon: Clock,
    },
    {
      id: 3,
      title: "Shipped",
      description: "Your order is on its way",
      date: order.status === "Shipped" || order.status === "Delivered"
        ? "In progress"
        : "Pending",
      completed: order.status === "Shipped" || order.status === "Delivered",
      icon: Truck,
    },
    {
      id: 4,
      title: "Delivered",
      description: "Order delivered to you",
      date: order.status === "Delivered" ? order.updatedAt : "Pending",
      completed: order.status === "Delivered",
      icon: CheckCircle,
    },
  ];

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        {/* Header */}
        <div className="border-b border-border bg-card px-6 py-8 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <Link
              to="/admin/orders"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-4"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Orders
            </Link>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {order.orderNumber}
            </h1>
            <p className="text-muted-foreground">
              Track your order and view order details
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="mx-auto max-w-4xl px-4 py-8 lg:px-8 lg:py-12">
          {/* Order Status Timeline */}
          <div className="admin-card p-6 mb-8">
            <h2 className="text-lg font-semibold text-foreground mb-8">
              Order Status
            </h2>
            <div className="relative">
              {/* Timeline */}
              <div className="space-y-8">
                {steps.map((step, idx) => {
                  const Icon = step.icon;
                  const isLast = idx === steps.length - 1;

                  return (
                    <div key={step.id} className="flex items-start gap-4">
                      {/* Timeline dot and line */}
                      <div className="relative flex flex-col items-center">
                        <div
                          className={`h-12 w-12 rounded-full border-2 flex items-center justify-center transition-colors ${
                            step.completed
                              ? "border-green-500 bg-green-50 dark:bg-green-950"
                              : "border-gray-300 bg-gray-50 dark:bg-gray-900"
                          }`}
                        >
                          <Icon
                            className={`h-6 w-6 ${
                              step.completed
                                ? "text-green-600"
                                : "text-gray-400"
                            }`}
                          />
                        </div>
                        {!isLast && (
                          <div
                            className={`w-1 h-20 mt-2 ${
                              step.completed
                                ? "bg-green-500"
                                : "bg-gray-300 dark:bg-gray-700"
                            }`}
                          />
                        )}
                      </div>

                      {/* Step content */}
                      <div className="pt-2">
                        <h3 className="font-semibold text-foreground">
                          {step.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {step.description}
                        </p>
                        <p
                          className={`text-sm mt-1 ${
                            step.completed
                              ? "text-green-600 font-medium"
                              : "text-muted-foreground"
                          }`}
                        >
                          {step.date}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Order Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Shipping Information */}
            <div className="admin-card p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Shipping Information
              </h2>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Recipient</p>
                  <p className="font-medium text-foreground">
                    {order.customerName}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Address</p>
                  <p className="font-medium text-foreground">
                    {order.shippingAddress.street}
                  </p>
                  <p className="text-sm text-foreground">
                    {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
                    {order.shippingAddress.zipCode}
                  </p>
                  <p className="text-sm text-foreground">
                    {order.shippingAddress.country}
                  </p>
                </div>
                {order.trackingNumber && (
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Tracking Number
                    </p>
                    <p className="font-mono font-medium text-primary">
                      {order.trackingNumber}
                    </p>
                  </div>
                )}
                {order.estimatedDelivery && (
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Estimated Delivery
                    </p>
                    <p className="font-medium text-foreground">
                      {order.estimatedDelivery}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Payment Information */}
            <div className="admin-card p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Payment Information
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Order Status</span>
                  <span
                    className={`font-medium px-3 py-1 rounded-full text-sm ${
                      order.status === "Delivered"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        : order.status === "Shipped"
                        ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                        : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Payment Status</span>
                  <span
                    className={`font-medium px-3 py-1 rounded-full text-sm ${
                      order.paymentStatus === "Paid"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                    }`}
                  >
                    {order.paymentStatus}
                  </span>
                </div>
                <div className="border-t border-border pt-3 mt-3">
                  <div className="flex justify-between mb-2">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="text-foreground">
                      ${order.subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-muted-foreground">Tax</span>
                    <span className="text-foreground">
                      ${order.tax.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-foreground">
                      ${order.shipping.toFixed(2)}
                    </span>
                  </div>
                  {order.discount > 0 && (
                    <div className="flex justify-between mb-2">
                      <span className="text-muted-foreground">Discount</span>
                      <span className="text-green-600">
                        -${order.discount.toFixed(2)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-border pt-3 mt-3">
                    <span className="font-semibold text-foreground">Total</span>
                    <span className="font-bold text-lg text-primary">
                      ${order.total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div className="admin-card overflow-hidden">
            <div className="px-6 py-4 border-b border-border bg-secondary/30">
              <h2 className="text-lg font-semibold text-foreground">
                Order Items
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-6 py-3 text-left font-semibold text-foreground">
                      Product
                    </th>
                    <th className="px-6 py-3 text-left font-semibold text-foreground">
                      Quantity
                    </th>
                    <th className="px-6 py-3 text-left font-semibold text-foreground">
                      Price
                    </th>
                    <th className="px-6 py-3 text-left font-semibold text-foreground">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {order.items.map((item, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-border hover:bg-secondary/20"
                    >
                      <td className="px-6 py-3 font-medium text-foreground">
                        {item.productName}
                      </td>
                      <td className="px-6 py-3 text-foreground">
                        {item.quantity}
                      </td>
                      <td className="px-6 py-3 text-foreground">
                        ${item.price.toFixed(2)}
                      </td>
                      <td className="px-6 py-3 font-semibold text-foreground">
                        ${item.total.toFixed(2)}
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
