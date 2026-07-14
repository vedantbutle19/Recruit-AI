import { Bell, Search } from "lucide-react";

export default function Header() {
    return (
        <header className="h-20 border-b border-zinc-800 bg-zinc-950 flex items-center justify-between px-8">
            <h2 className="text-xl font-semibold">Dashboard</h2>

            <div className="flex items-center gap-4">
                <div className="flex items-center bg-zinc-900 rounded-lg px-3 py-2">
                    <Search size={18} />
                    <input
                        className="bg-transparent outline-none ml-2"
                        placeholder="Search..."
                    />
                </div>

                <Bell />
            </div>
        </header>
    );
}