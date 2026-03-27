import { Shield, Building2, MapPin, User, Plus, Search, MoreVertical } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

const users = [
  { id: 1, name: 'Dr. Rajesh Kumar', role: 'admin', designation: 'Director of Agriculture', district: 'All', status: 'active', lastLogin: '2025-07-22' },
  { id: 2, name: 'Sri. Venkata Ramana', role: 'district', designation: 'DAO, Anantapur', district: 'Anantapur', status: 'active', lastLogin: '2025-07-22' },
  { id: 3, name: 'Sri. Suresh Babu', role: 'district', designation: 'DAO, Kurnool', district: 'Kurnool', status: 'active', lastLogin: '2025-07-21' },
  { id: 4, name: 'Smt. Lakshmi Devi', role: 'mandal', designation: 'MAO, Raptadu', district: 'Anantapur', status: 'active', lastLogin: '2025-07-22' },
  { id: 5, name: 'Sri. Narayana', role: 'mandal', designation: 'RSK, Guntakal', district: 'Anantapur', status: 'active', lastLogin: '2025-07-20' },
  { id: 6, name: 'Sri. Ramaiah', role: 'farmer', designation: 'Farmer', district: 'Anantapur', status: 'active', lastLogin: '2025-07-19' },
  { id: 7, name: 'Smt. Padma', role: 'farmer', designation: 'Farmer', district: 'Kurnool', status: 'inactive', lastLogin: '2025-06-15' },
];

const roleIcons = { admin: Shield, district: Building2, mandal: MapPin, farmer: User };
const roleColors = {
  admin: 'bg-primary/10 text-primary',
  district: 'bg-blue-500/10 text-blue-600',
  mandal: 'bg-amber-500/10 text-amber-600',
  farmer: 'bg-emerald-500/10 text-emerald-600',
};

const UserManagement = () => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="max-w-[1400px] mx-auto space-y-6"
  >
    <div className="flex items-center justify-between">
      <div>
        <h3 className="font-display font-semibold">User Management</h3>
        <p className="text-xs text-muted-foreground">{users.length} registered users across all roles</p>
      </div>
      <button 
        onClick={() => toast.success('New user form initialized. (Mock Action)')}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors cursor-pointer shadow-sm"
      >
        <Plus className="w-4 h-4" /> Add User
      </button>
    </div>

    <motion.div 
      initial="hidden" animate="show" 
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } }} 
      className="grid grid-cols-2 md:grid-cols-4 gap-4"
    >
      {(['admin', 'district', 'mandal', 'farmer'] as const).map(role => {
        const Icon = roleIcons[role];
        const count = users.filter(u => u.role === role).length;
        return (
          <motion.div 
            variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }} 
            key={role} 
            className="glass-card p-4 flex items-center gap-3"
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${roleColors[role]}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-lg font-bold font-display">{count}</p>
              <p className="text-[10px] text-muted-foreground capitalize">{role} Users</p>
            </div>
          </motion.div>
        );
      })}
    </motion.div>

    <div className="glass-card p-5">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/60 border border-border/50 flex-1 max-w-sm">
          <Search className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">Search users…</span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Name</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Role</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Designation</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">District</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Status</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Last Login</th>
              <th className="py-2 px-3"></th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => {
              const Icon = roleIcons[u.role as keyof typeof roleIcons];
              return (
                <tr key={u.id} className="border-b border-border/50 hover:bg-secondary/30">
                  <td className="py-2.5 px-3 font-medium">{u.name}</td>
                  <td className="py-2.5 px-3">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${roleColors[u.role as keyof typeof roleColors]}`}>
                      <Icon className="w-3 h-3" /> {u.role}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-muted-foreground">{u.designation}</td>
                  <td className="py-2.5 px-3">{u.district}</td>
                  <td className="py-2.5 px-3">
                    <span className={`stat-indicator ${u.status === 'active' ? 'stat-up' : 'bg-muted text-muted-foreground'}`}>
                      {u.status}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-muted-foreground">{u.lastLogin}</td>
                  <td className="py-2.5 px-3">
                    <button className="w-7 h-7 rounded flex items-center justify-center hover:bg-secondary/60">
                      <MoreVertical className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  </motion.div>
);

export default UserManagement;
