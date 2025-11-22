import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { useState } from "react";
import { JobDiscovery } from "./components/JobDiscovery";
import { PostJob } from "./components/PostJob";
import { MyJobs } from "./components/MyJobs";
import { SplineSceneBasic } from "./components/ui/demo";
import { motion, AnimatePresence } from "framer-motion";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-neutral-950 text-white relative">

      {/* Particles */}
      <div className="pointer-events-none fixed inset-0 opacity-40">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-blue-500/20 blur-[160px]" />
      </div>
{/* Header */}
<motion.header
  initial={{ y: -20, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ duration: 0.4 }}
  className="sticky top-0 z-40 bg-black/30 backdrop-blur-xl border-b border-white/10 shadow-lg"
>
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">

    {/* LOGO + TITLE */}
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex items-center space-x-3"
    >
      {/* Logo Image */}
      <img
        src="/GigLogo.jpg"
        alt="Gig Desk Logo"
        className="w-10 h-10 object-contain select-none"
      />

      {/* Title & Subtitle */}
      <div className="flex flex-col leading-tight">
        <h1 className="text-xl font-extrabold bg-gradient-to-r from-blue-500 to-blue-300 bg-clip-text text-transparent">
          The Gig Desk
        </h1>
        <span className="text-xs text-neutral-400 hidden sm:block">
          Freelance Assignment Marketplace
        </span>
      </div>
    </motion.div>

    {/* Sign Out */}
    <Authenticated>
      <SignOutButton />
    </Authenticated>
  </div>
</motion.header>


      {/* Body */}
      <main className="flex-1">
        <Authenticated>
          <AuthenticatedApp />
        </Authenticated>
        <Unauthenticated>
          <UnauthenticatedApp />
        </Unauthenticated>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-6 text-center text-neutral-500 text-sm bg-black/20 backdrop-blur-xl">
        © 2025 The Gig Desk — All Rights Reserved
      </footer>

      <Toaster position="bottom-right" richColors theme="dark" />
    </div>
  );
}

function AuthenticatedApp() {
  const [activeTab, setActiveTab] = useState<"discover" | "post" | "my-jobs">("discover");
  const loggedInUser = useQuery(api.auth.loggedInUser);

  if (loggedInUser === undefined) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">

      {/* Spline Hero */}
      {/* Clean Premium Hero Section */}
<div className="rounded-2xl p-10 bg-gradient-to-b from-neutral-900 to-neutral-800 border border-white/10 shadow-xl text-center overflow-visible">
  <h1 className="text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-blue-200 pb-2 leading-tight">
    Welcome to The Gig Desk
  </h1>
  <p className="text-neutral-400 mt-4 text-lg">
    Find assignments, post jobs, and grow your writing career.
  </p>
</div>



      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-2"
      >
        <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-400">
          Welcome back, {loggedInUser?.email?.split("@")[0] || "Writer"}!
        </h2>
        <p className="text-neutral-400 text-lg">Find your next assignment or post a new job.</p>
      </motion.div>

      {/* Tabs */}
            {/* Tabs */}
      <div className="border-b border-white/10 mb-2">
        <nav className="flex space-x-8">
          {[
            { key: "discover", label: "Discover Jobs" },
            { key: "post", label: "Post a Job" },
            { key: "my-jobs", label: "My Jobs" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`
                relative py-3 text-sm font-medium transition
                ${
                  activeTab === tab.key
                    ? "text-white"
                    : "text-neutral-400 hover:text-neutral-200"
                }
              `}
            >
              {tab.label}
              {activeTab === tab.key && (
                <motion.span
                  layoutId="tab-underline"
                  className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-blue-500 rounded-full shadow-[0_0_12px_rgba(59,130,246,0.7)]"
                />
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Animated Tab Views */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
          exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
          transition={{ duration: 0.35 }}
        >
          {activeTab === "discover" && <JobDiscovery />}
          {activeTab === "post" && <PostJob />}
          {activeTab === "my-jobs" && <MyJobs />}
        </motion.div>
      </AnimatePresence>

    </div>
  );
}

function UnauthenticatedApp() {
  return (
    <div className="flex items-center justify-center min-h-[60vh] py-20 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full space-y-10 text-center"
      >
        <div className="space-y-4">
          <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-white to-neutral-400">
            Join The Gig Desk
          </h2>
          <p className="text-neutral-400">
            Connect with clients and writers for academic assignments.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          <div className="bg-neutral-900/60 backdrop-blur-xl p-4 rounded-xl border border-white/10 shadow-md">
            <div className="text-blue-400 font-semibold mb-2">For Clients</div>
            <ul className="text-neutral-300 text-sm space-y-1">
              <li>• Post assignments easily</li>
              <li>• Set budget & deadline</li>
              <li>• Find qualified writers</li>
            </ul>
          </div>

          <div className="bg-neutral-900/60 backdrop-blur-xl p-4 rounded-xl border border-white/10 shadow-md">
            <div className="text-blue-400 font-semibold mb-2">For Writers</div>
            <ul className="text-neutral-300 text-sm space-y-1">
              <li>• Browse available jobs</li>
              <li>• Accept jobs instantly</li>
              <li>• Manage workload</li>
            </ul>
          </div>
        </div>

        <SignInForm />
      </motion.div>
    </div>
  );
}



