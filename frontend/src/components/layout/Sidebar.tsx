import {
    LayoutDashboard,
    Users,
    Briefcase,
    Calendar,
    BarChart3,
    Settings,
} from "lucide-react";

const menu = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Candidates", icon: Users },
    { name: "Jobs", icon: Briefcase },
    { name: "Interviews", icon: Calendar },
    { name: "Analytics", icon: BarChart3 },
    { name: "Settings", icon: Settings },
];

export default function Sidebar() {
    return (
        <aside className="w-64 bg-zinc-900 border-r border-zinc-800 min-h-screen p-6">
            <h1 className="text-2xl font-bold text-violet-500 mb-8">
                RecruitIQ AI
            </h1>

            <nav className="space-y-2">
                {menu.map((item) => {
                    const Icon = item.icon;

                    return (
                        <button
                            key={item.name}
                            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 hover:bg-zinc-800"
                        >
                            <Icon size={20} />
                            {item.name}
                        </button>
                    );
                })}
            </nav>
        </aside>
    );
}