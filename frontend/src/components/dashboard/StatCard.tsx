import type { LucideIcon } from "lucide-react";

interface StatCardProps {
    title: string;
    value: number;
    change: string;
    color: string;
    icon: LucideIcon;
}

export default function StatCard({
    title,
    value,
    change,
    icon: Icon,
}: StatCardProps) {
    return (
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 transition-all duration-300 hover:border-violet-500 hover:shadow-lg hover:shadow-violet-500/10">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-zinc-400">{title}</p>

                    <h2 className="mt-3 text-4xl font-bold text-white">
                        {value}
                    </h2>

                    <p className="mt-2 text-sm text-green-400">
                        {change} this month
                    </p>
                </div>

                <div className="rounded-xl bg-violet-600/20 p-3">
                    <Icon size={28} className="text-violet-500" />
                </div>
            </div>
        </div>
    );
}