import { adminUsers } from "../../data/adminData";

export default function AdminUsers() {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">All users</h2>
          <p className="mt-1 text-slate-500">
            View reader accounts, contact details, roles, and activity.
          </p>
        </div>
        <span className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-bold text-slate-700">
          {adminUsers.length} users
        </span>
      </div>

      <div className="mt-6 overflow-hidden rounded-lg border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">User</th>
              <th className="px-4 py-3 font-semibold">Phone</th>
              <th className="px-4 py-3 font-semibold">Role</th>
              <th className="px-4 py-3 font-semibold">Orders</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {adminUsers.map((user) => (
              <tr key={user.id}>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-lg bg-slate-900 font-bold text-white">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{user.name}</p>
                      <p className="text-slate-500">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 text-slate-600">{user.phone}</td>
                <td className="px-4 py-4 text-slate-600">{user.role}</td>
                <td className="px-4 py-4 font-semibold text-slate-900">
                  {user.orders}
                </td>
                <td className="px-4 py-4">
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
                    {user.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
