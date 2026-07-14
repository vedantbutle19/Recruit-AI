import MainLayout from "../../components/layout/MainLayout";
import StatCard from "../../components/dashboard/StatCard";
import HiringChart from "../../components/dashboard/HiringChart";
import RecentCandidates from "../../components/dashboard/RecentCandidates";
import UpcomingInterviews from "../../components/dashboard/UpcomingInterviews";

import { dashboardStats } from "../../constants/dashboard.ts";

import {
    Users,
    Briefcase,
    Calendar,
    CheckCircle,
} from "lucide-react";

const icons = [
    Users,
    Briefcase,
    Calendar,
    CheckCircle,
];

export default function Dashboard() {
    return (
        <MainLayout>
            <div className="space-y-8 p-8">
                {/* Header */}
                <div>
                    <h1 className="text-4xl font-bold text-white">
                        Dashboard
                    </h1>

                    <p className="mt-2 text-zinc-400">
                        Welcome back! Here's what's happening today.
                    </p>
                </div>

                {/* KPI Cards */}
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                    {dashboardStats.map((item, index) => {
                        const Icon = icons[index];

                        return (
                            <StatCard
                                key={item.title}
                                title={item.title}
                                value={item.value}
                                change={item.change}
                                color={item.color}
                                icon={Icon}
                            />
                        );
                    })}
                </div>

                {/* Charts */}
                <div className="grid gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <HiringChart />
                    </div>

                    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
                        <h2 className="mb-4 text-xl font-semibold">
                            Skill Distribution
                        </h2>

                        <div className="flex h-72 items-center justify-center rounded-xl border border-dashed border-zinc-700 text-zinc-500">
                            Coming Soon
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="grid gap-6 lg:grid-cols-2">
                    <RecentCandidates />
                    <UpcomingInterviews />
                </div>
            </div>
        </MainLayout>
    );
}