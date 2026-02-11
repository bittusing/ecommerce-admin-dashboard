import { AdminLayout } from "@/components/AdminLayout";
import { Plus, Search, Filter, MoreVertical } from "lucide-react";
import { useState } from "react";

export default function Users() {
  const [searchTerm, setSearchTerm] = useState("");

  const users = [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      phone: "+1 234 567 8900",
      joinDate: "2024-01-15",
      orders: 5,
      spent: "$2,499.45",
      status: "Active",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      phone: "+1 234 567 8901",
      joinDate: "2024-01-20",
      orders: 8,
      spent: "$3,899.92",
      status: "Active",
    },
    {
      id: 3,
      name: "Mike Johnson",
      email: "mike@example.com",
      phone: "+1 234 567 8902",
      joinDate: "2024-02-01",
      orders: 3,
      spent: "$749.97",
      status: "Active",
    },
    {
      id: 4,
      name: "Sarah Williams",
      email: "sarah@example.com",
      phone: "+1 234 567 8903",
      joinDate: "2024-02-05",
      orders: 2,
      spent: "$449.98",
      status: "Inactive",
    },
    {
      id: 5,
      name: "Robert Brown",
      email: "robert@example.com",
      phone: "+1 234 567 8904",
      joinDate: "2024-02-08",
      orders: 1,
      spent: "$299.99",
      status: "Active",
    },
    {
      id: 6,
      name: "Emily Davis",
      email: "emily@example.com",
      phone: "+1 234 567 8905",
      joinDate: "2024-02-08",
      orders: 4,
      spent: "$1,299.96",
      status: "Active",
    },
  ];

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "Inactive":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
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
            <h1 className="text-3xl font-bold text-foreground mb-2">Users</h1>
            <p className="text-muted-foreground">
              Manage customer accounts and profiles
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
                  placeholder="Search users..."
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
            <button className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
              <Plus className="h-4 w-4" />
              Add User
            </button>
          </div>

          {/* Users Table */}
          <div className="admin-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-secondary/30">
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Name
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Email
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Phone
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Join Date
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Orders
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-foreground">
                      Total Spent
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
                  {filteredUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="border-b border-border hover:bg-secondary/20 transition-colors"
                    >
                      <td className="px-6 py-4 font-medium text-foreground">
                        {user.name}
                      </td>
                      <td className="px-6 py-4 text-foreground">{user.email}</td>
                      <td className="px-6 py-4 text-muted-foreground">
                        {user.phone}
                      </td>
                      <td className="px-6 py-4 text-foreground">
                        {user.joinDate}
                      </td>
                      <td className="px-6 py-4 text-center font-semibold text-foreground">
                        {user.orders}
                      </td>
                      <td className="px-6 py-4 font-semibold text-primary">
                        {user.spent}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 font-medium ${getStatusColor(
                            user.status
                          )}`}
                        >
                          {user.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button className="inline-flex items-center justify-center rounded-lg p-2 hover:bg-secondary transition-colors">
                          <MoreVertical className="h-4 w-4 text-muted-foreground" />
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
              Showing {filteredUsers.length} of {users.length} users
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
