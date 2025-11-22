import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { motion } from "framer-motion";

export function MyJobs() {
  const clientJobs = useQuery(api.jobs.getMyClientJobs);
  const writerJobs = useQuery(api.jobs.getMyWriterJobs);
  console.log("clientJobs →", clientJobs);
  console.log("writerJobs →", writerJobs);


  if (clientJobs === undefined || writerJobs === undefined) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open":
        return "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40";
      case "In Progress":
        return "bg-blue-500/20 text-blue-300 border border-blue-400/40";
      case "Completed":
        return "bg-purple-500/20 text-purple-300 border border-purple-400/40";
      case "Awaiting Payment":
        return "bg-amber-500/20 text-amber-300 border border-amber-400/40";
      default:
        return "bg-neutral-700/60 text-neutral-200 border border-neutral-500/60";
    }
  };

  const SectionCard = ({
    title,
    emptyIcon,
    emptyText,
    jobs,
  }: {
    title: string;
    emptyIcon: string;
    emptyText: string;
    jobs: any[];
  }) => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="space-y-4"
      >
        <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-400">
          {title}
        </h3>

        {jobs.length === 0 ? (
          <div className="bg-neutral-900/60 backdrop-blur-xl rounded-2xl border border-white/10 p-8 text-center shadow-lg">
            <div className="text-neutral-500 text-4xl mb-4">{emptyIcon}</div>
            <p className="text-neutral-400">{emptyText}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {jobs.map((job, index) => (
              <motion.div
                key={job._id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="
                  relative
                  group
                  bg-neutral-900/60 
                  backdrop-blur-xl 
                  rounded-2xl 
                  border border-white/10 
                  p-5 
                  shadow-lg 
                  hover:shadow-[0_0_24px_rgba(59,130,246,0.45)] 
                  hover:border-blue-500/40 
                  hover:-translate-y-1 
                  transition-all 
                  duration-300
                "
              >
                {/* Glow overlay */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/0 via-blue-500/15 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-3 gap-2">
                    <h4 className="font-semibold text-white line-clamp-2 flex-1">
                      {job.title}
                    </h4>
                    <span
                      className={
                        "px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap " +
                        getStatusColor(job.status)
                      }
                    >
                      {job.status}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm text-neutral-300">
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Pages</span>
                      <span className="font-medium text-white">
                        {job.page_count}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Budget</span>
                      <span className="font-medium text-emerald-400">
                        ${job.budget}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Due</span>
                      <span className="font-medium text-white">
                        {new Date(job.due_date).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    );
  };

  return (
    <div className="space-y-10">
      <SectionCard
        title="Jobs I Posted"
        emptyIcon="📋"
        emptyText="You haven't posted any jobs yet."
        jobs={clientJobs}
      />

      <SectionCard
        title="Jobs I'm Working On"
        emptyIcon="✍️"
        emptyText="You haven't accepted any jobs yet."
        jobs={writerJobs}
      />
    </div>
  );
}

