import { Mail, Bell, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function EmailSettings() {
  const [notifications, setNotifications] = useState({
    newOrder: true,
    orderShipped: true,
    orderDelivered: true,
    lowStock: true,
    outOfStock: true,
    newReview: false,
    newCustomer: false,
    paymentReceived: true,
    refundProcessed: true,
  });

  const handleToggle = (key: keyof typeof notifications) => {
    setNotifications({ ...notifications, [key]: !notifications[key] });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Email Configuration */}
      <div className="admin-card p-8 border-l-4 border-l-blue-500">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-500/10 rounded-xl">
            <Mail className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Email Configuration</h2>
            <p className="text-sm text-muted-foreground">SMTP settings for sending emails</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                SMTP Host
              </label>
              <input
                type="text"
                defaultValue="smtp.gmail.com"
                className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="smtp.example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                SMTP Port
              </label>
              <input
                type="number"
                defaultValue="587"
                className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="587"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                SMTP Username
              </label>
              <input
                type="text"
                defaultValue="noreply@bartanbazar.com"
                className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="your-email@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                SMTP Password
              </label>
              <input
                type="password"
                defaultValue="••••••••••••"
                className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="Your password"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              From Email Address
            </label>
            <input
              type="email"
              defaultValue="noreply@bartanbazar.com"
              className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-blue-500 focus:outline-none transition-colors"
              placeholder="noreply@yoursite.com"
            />
            <p className="text-xs text-muted-foreground mt-1">
              This email will appear as the sender in all outgoing emails
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              From Name
            </label>
            <input
              type="text"
              defaultValue="BartanBazar"
              className="w-full rounded-lg border-2 border-border bg-background px-4 py-3 text-foreground focus:border-blue-500 focus:outline-none transition-colors"
              placeholder="Your Site Name"
            />
          </div>
        </div>
      </div>

      {/* Order Notifications */}
      <div className="admin-card p-8 border-l-4 border-l-green-500">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-green-500/10 rounded-xl">
            <CheckCircle className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Order Notifications</h2>
            <p className="text-sm text-muted-foreground">Email alerts for order events</p>
          </div>
        </div>

        <div className="space-y-4">
          <NotificationToggle
            label="New Order Received"
            description="Get notified when a customer places a new order"
            checked={notifications.newOrder}
            onChange={() => handleToggle('newOrder')}
          />
          <NotificationToggle
            label="Order Shipped"
            description="Notification when an order is marked as shipped"
            checked={notifications.orderShipped}
            onChange={() => handleToggle('orderShipped')}
          />
          <NotificationToggle
            label="Order Delivered"
            description="Alert when an order is successfully delivered"
            checked={notifications.orderDelivered}
            onChange={() => handleToggle('orderDelivered')}
          />
          <NotificationToggle
            label="Payment Received"
            description="Notification for successful payment transactions"
            checked={notifications.paymentReceived}
            onChange={() => handleToggle('paymentReceived')}
          />
          <NotificationToggle
            label="Refund Processed"
            description="Alert when a refund is processed for a customer"
            checked={notifications.refundProcessed}
            onChange={() => handleToggle('refundProcessed')}
          />
        </div>
      </div>

      {/* Inventory Notifications */}
      <div className="admin-card p-8 border-l-4 border-l-orange-500">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-orange-500/10 rounded-xl">
            <Bell className="h-6 w-6 text-orange-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Inventory Notifications</h2>
            <p className="text-sm text-muted-foreground">Stock level alerts</p>
          </div>
        </div>

        <div className="space-y-4">
          <NotificationToggle
            label="Low Stock Alert"
            description="Get notified when product stock falls below threshold (10 items)"
            checked={notifications.lowStock}
            onChange={() => handleToggle('lowStock')}
          />
          <NotificationToggle
            label="Out of Stock Alert"
            description="Immediate notification when a product goes out of stock"
            checked={notifications.outOfStock}
            onChange={() => handleToggle('outOfStock')}
          />
        </div>
      </div>

      {/* Customer Notifications */}
      <div className="admin-card p-8 border-l-4 border-l-purple-500">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-purple-500/10 rounded-xl">
            <Bell className="h-6 w-6 text-purple-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Customer Notifications</h2>
            <p className="text-sm text-muted-foreground">Customer activity alerts</p>
          </div>
        </div>

        <div className="space-y-4">
          <NotificationToggle
            label="New Customer Registration"
            description="Alert when a new customer creates an account"
            checked={notifications.newCustomer}
            onChange={() => handleToggle('newCustomer')}
          />
          <NotificationToggle
            label="New Product Review"
            description="Notification when customers submit product reviews"
            checked={notifications.newReview}
            onChange={() => handleToggle('newReview')}
          />
        </div>
      </div>
    </div>
  );
}

function NotificationToggle({ label, description, checked, onChange }: {
  label: string;
  description: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <div className="flex items-start justify-between p-4 border-2 border-border rounded-lg hover:bg-secondary/20 transition-colors">
      <div className="flex-1">
        <h3 className="text-sm font-semibold text-foreground mb-1">{label}</h3>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <label className="relative inline-flex items-center cursor-pointer ml-4">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="sr-only peer"
        />
        <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
      </label>
    </div>
  );
}
