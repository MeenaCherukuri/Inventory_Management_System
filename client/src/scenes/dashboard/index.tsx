import React from "react";
import { useGetDashboardStatsQuery } from "../../state/api";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const Dashboard = () => {
  const { data, isLoading } = useGetDashboardStatsQuery(undefined);

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-gray-500 text-sm">Total Revenue</h3>
          <p className="text-2xl font-bold">${data?.totalRevenue.toFixed(2)}</p>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-gray-500 text-sm">Total Products</h3>
          <p className="text-2xl font-bold">{data?.totalProducts}</p>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <h3 className="text-gray-500 text-sm">Total Invoices</h3>
          <p className="text-2xl font-bold">{data?.totalInvoices}</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded shadow mb-8">
        <h2 className="text-xl font-bold mb-4">Recent Invoices</h2>
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">ID</th>
              <th className="py-2">Date</th>
              <th className="py-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {data?.recentInvoices.map((invoice: any) => (
              <tr key={invoice.id} className="border-b">
                <td className="py-2">{invoice.id.substring(0, 8)}...</td>
                <td className="py-2">{new Date(invoice.createdAt).toLocaleDateString()}</td>
                <td className="py-2">${invoice.total.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
