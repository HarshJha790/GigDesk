import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import { Id } from "../../convex/_generated/dataModel";
import { motion } from "framer-motion";


export function JobDiscovery() {
  const openJobs = useQuery(api.jobs.getOpenJobs);
  const acceptJob = useMutation(api.jobs.acceptJob);

  const handleAcceptJob = async (jobId: Id<"jobs">) => {
    try {
      await acceptJob({ jobId });
      toast.success("Job accepted successfully!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to accept job");
    }
  };

  if (openJobs === undefined) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (openJobs.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-6xl mb-4">📝</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No Open Jobs</h3>
        <p className="text-gray-600">Check back later for new assignments!</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-white mb-2">Available Jobs</h3>
<p className="text-neutral-400">{openJobs.length} open assignment{openJobs.length !== 1 ? 's' : ''} available</p>


      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {openJobs.map((job, index) => (

          <motion.div
  key={job._id}
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4, delay: index * 0.05 }}
  onMouseMove={(e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    e.currentTarget.style.transform = `rotateY(${x / 20}deg) rotateX(${-y / 20}deg)`;
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "rotateY(0deg) rotateX(0deg)";
  }}
  className="
    relative
    group
    bg-neutral-900/60 
    backdrop-blur-md 
    rounded-xl 
    border border-white/10 
    p-6 
    shadow-lg 
    hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] 
    hover:border-blue-500/40 
    transition-all 
    duration-300
  "
>


  <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500/0 via-blue-500/20 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>


            <div className="mb-4">
              <h4 className="text-lg font-semibold text-white mb-2 line-clamp-2">
  {job.title}
</h4>

<p className="text-neutral-400 text-sm line-clamp-3 mb-4">
  {job.description}
</p>

            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-sm text-neutral-400
">Pages:</span>
                <span className="font-medium text-white
">{job.page_count}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-neutral-400
">Budget:</span>
                <span className="font-semibold text-green-400
">${job.budget}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-neutral-400
">Due Date:</span>
                <span className="font-medium text-white
">
                  {new Date(job.due_date).toLocaleDateString()}
                </span>
              </div>
            </div>

            <button
  onClick={() => handleAcceptJob(job._id)}
  className="
    w-full 
    bg-blue-600 
    text-white 
    py-2 px-4 
    rounded-md 
    font-medium 
    hover:bg-blue-500 
    hover:shadow-[0_0_12px_rgba(59,130,246,0.5)]
    transition-all 
    duration-300
  "
>
  Accept Job
</button>

          </motion.div>

        ))}
      </div>
    </div>
  );
}
