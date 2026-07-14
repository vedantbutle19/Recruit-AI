export default function Login() {
    return (
        <div className="min-h-screen bg-zinc-950 text-white flex">
            {/* Left Side */}
            <div className="hidden lg:flex w-1/2 items-center justify-center bg-gradient-to-br from-zinc-900 to-zinc-950 p-12">
                <div>
                    <h1 className="text-5xl font-bold">RecruitIQ AI</h1>
                    <p className="mt-4 text-zinc-400 text-lg max-w-md">
                        AI-powered recruitment platform to analyze resumes, rank candidates,
                        and streamline hiring.
                    </p>
                </div>
            </div>

            {/* Right Side */}
            <div className="flex-1 flex items-center justify-center px-6">
                <div className="w-full max-w-md bg-zinc-900 rounded-2xl border border-zinc-800 p-8 shadow-2xl">
                    <h2 className="text-3xl font-bold mb-2">Welcome Back</h2>
                    <p className="text-zinc-400 mb-8">
                        Sign in to continue to RecruitIQ AI
                    </p>

                    <form className="space-y-5">
                        <div>
                            <label className="block mb-2 text-sm">Email</label>
                            <input
                                type="email"
                                placeholder="john@example.com"
                                className="w-full rounded-lg bg-zinc-800 border border-zinc-700 px-4 py-3 outline-none focus:border-violet-500"
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-sm">Password</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="w-full rounded-lg bg-zinc-800 border border-zinc-700 px-4 py-3 outline-none focus:border-violet-500"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full rounded-lg bg-violet-600 hover:bg-violet-700 transition py-3 font-semibold"
                        >
                            Sign In
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}