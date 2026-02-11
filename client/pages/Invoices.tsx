import { AdminLayout } from "@/components/AdminLayout";
import { Download, Search, Filter, Eye } from "lucide-react";
import { useState } from "react";

export default function Invoices() {
  const [searchTerm, setSearchTerm] = useState("");

  const invoices = [
    {
      id: "#INV-001",
      orderRef: "#ORD-001",
      customer: "John Doe",
      amount: "$599.97",
      issueDate: "2024-02-10",
      dueDate: "2024-02-17",
      status: "Paid",
    },
    {
      id: "#INV-002",
      orderRef: "#ORD-002",
      customer: "Jane Smith",
      amount: "$199.99",
      issueDate: "2024-02-10",
      dueDate: "2024-02-17",
      status: "Pending",
    },
    {
      id: "#INV-003",
      orderRef: "#ORD-003",
      customer: "Mike Johnson",
      amount: "$312.98",
      issueDate: "2024-02-09",
      dueDate: "2024-02-16",
      status: "Paid",
    },
    {
      id: "#INV-004",
      orderRef: "#ORD-004",
      customer: "Sarah Williams",
      amount: "$24.99",
      issueDate: "2024-02-09",
      dueDate: "2024-02-16",
      status: "Paid",
    },
    {
      id: "#INV-005",
      orderRef: "#ORD-005",
      customer: "Robert Brown",
      amount: "$899.96",
      issueDate: "2024-02-08",
      dueDate: "2024-02-15",
      status: "Overdue",
    },
    {
      id: "#INV-006",
      orderRef: "#ORD-006",
      customer: "Emily Davis",
      amount: "$449.98",
      issueDate: "2024-02-08",
      dueDate: "2024-02-15",
      status: "Paid",
    },
  ];

  const filteredInvoices = invoices.filter(
    (invoice) =>
      invoice.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.customer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Paid":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "Pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "Overdue":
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
              Invoices
            </h1>
            <p className="text-muted-foreground">
              Manage and track all customer invoices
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
                  placeholder="Search invoices..."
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
            <button className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors">
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Export</span>
            </button>
          </div>

          {/* Invoices Table */}
          <div className="admin-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-secondary/30">
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Invoice ID
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Order Ref
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Customer
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Amount
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Issue Date
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Due Date
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Status
                    </th>
                    <th className="px-6 py-4 text-center font-semibold text-foreground">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredInvoices.map((invoice) => (
                    <tr
                      key={invoice.id}
                      className="border-b border-border hover:bg-secondary/20 transition-colors"
                    >
                      <td className="px-6 py-4 font-semibold text-primary">
                        {invoice.id}
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">
                        {invoice.orderRef}
                      </td>
                      <td className="px-6 py-4 font-medium text-foreground">
                        {invoice.customer}
                      </td>
                      <td className="px-6 py-4 font-semibold text-foreground">
                        {invoice.amount}
                      </td>
                      <td className="px-6 py-4 text-foreground">
                        {invoice.issueDate}
                      </td>
                      <td className="px-6 py-4 text-foreground">
                        {invoice.dueDate}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 font-medium ${getStatusColor(
                            invoice.status
                          )}`}
                        >
                          {invoice.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button className="inline-flex items-center justify-center rounded-lg p-2 hover:bg-secondary transition-colors">
                          <Eye className="h-4 w-4 text-primary" />
                        </button>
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
              Showing {filteredInvoices.length} of {invoices.length} invoices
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
