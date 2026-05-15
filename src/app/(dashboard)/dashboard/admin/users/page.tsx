"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Search, UserPlus, Shield, Mail, Calendar, MoreVertical, Loader2, Users } from "lucide-react";

export default function AdminUsersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Mock users for demonstration
  const users = [
    { id: "1", name: "System Admin", email: "admin@wigmart.com", role: "ADMIN", status: "Active", joined: "2024-05-01" },
    { id: "2", name: "Elite Seller", email: "seller@wigmart.com", role: "SELLER", status: "Active", joined: "2024-05-02" },
    { id: "3", name: "Logistics Agent", email: "agent@wigmart.com", role: "AGENT", status: "Active", joined: "2024-05-03" },
    { id: "4", name: "Regular Buyer", email: "buyer@wigmart.com", role: "BUYER", status: "Active", joined: "2024-05-04" },
  ];

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-10 pb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-3xl font-black text-secondary tracking-tight">User Control Center</h3>
            <p className="text-foreground/50 font-medium">Manage permissions, roles, and account security.</p>
          </div>
          <button className="fintech-button bg-primary text-white shadow-soft flex items-center gap-3 px-8 py-4 text-sm font-black uppercase tracking-widest">
            <UserPlus className="h-5 w-5" /> Invite New User
          </button>
        </div>

        <div className="bg-white rounded-[2.5rem] border border-border shadow-deep overflow-hidden">
          <div className="p-8 border-b border-border bg-surface/30 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="relative max-w-md w-full">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/40" />
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-6 py-4 bg-white border border-border rounded-2xl focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all text-sm font-bold"
              />
            </div>
            <div className="flex items-center gap-3">
               <span className="text-xs font-black text-foreground/40 uppercase tracking-widest mr-2">Filter By:</span>
               <select className="bg-white border border-border rounded-xl px-4 py-2 text-xs font-bold text-secondary outline-none focus:border-primary">
                  <option>All Roles</option>
                  <option>Admin</option>
                  <option>Seller</option>
                  <option>Agent</option>
                  <option>Buyer</option>
               </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-surface text-[10px] font-black text-foreground/40 uppercase tracking-[0.2em]">
                <tr>
                  <th className="px-8 py-6">User Identity</th>
                  <th className="px-8 py-6">Role & Status</th>
                  <th className="px-8 py-6">Join Date</th>
                  <th className="px-8 py-6 text-right">Settings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {isLoading ? (
                  <tr>
                    <td colSpan={4} className="px-8 py-20 text-center">
                       <Loader2 className="h-10 w-10 text-primary animate-spin mx-auto" />
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-surface/50 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-5">
                        <div className="h-14 w-14 rounded-2xl bg-secondary text-white flex items-center justify-center font-black text-xl shadow-medium group-hover:scale-105 transition-transform">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-black text-secondary">{user.name}</p>
                          <div className="flex items-center gap-1.5 text-foreground/40 mt-0.5">
                             <Mail className="h-3 w-3" />
                             <p className="text-[11px] font-bold">{user.email}</p>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                           <Shield className={`h-3.5 w-3.5 ${user.role === 'ADMIN' ? 'text-primary' : 'text-foreground/40'}`} />
                           <span className="text-[10px] font-black text-secondary uppercase tracking-widest">
                             {user.role}
                           </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                           <div className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                           <span className="text-[10px] font-bold text-accent uppercase tracking-widest">{user.status}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2 text-foreground/50">
                        <Calendar className="h-4 w-4" />
                        <span className="text-xs font-bold">{user.joined}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                       <button className="p-3 text-foreground/30 hover:text-secondary transition-all hover:bg-surface rounded-xl">
                          <MoreVertical className="h-5 w-5" />
                       </button>
                    </td>
                  </tr>
                ))
                )}
              </tbody>
            </table>
          </div>
          
          {filteredUsers.length === 0 && (
            <div className="p-32 text-center">
               <Users className="h-16 w-16 text-foreground/5 mx-auto mb-6" />
               <p className="text-xl font-black text-secondary uppercase tracking-widest">No matching users</p>
               <p className="text-sm text-foreground/40 mt-2 font-medium">Refine your search or filter criteria.</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
