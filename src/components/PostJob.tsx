import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import { motion } from "framer-motion";

export function PostJob() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [pageCount, setPageCount] = useState("");
  const [budget, setBudget] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createJob = useMutation(api.jobs.createJob);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !description || !pageCount || !budget || !dueDate) {
      toast.error("Please fill in all fields");
      return;
    }

    const pageCountNum = parseInt(pageCount);
    const budgetNum = parseFloat(budget);

    if (pageCountNum <= 0) {
      toast.error("Page count must be greater than 0");
      return;
    }

    if (budgetNum <= 0) {
      toast.error("Budget must be greater than 0");
      return;
    }

    const dueDateTimestamp = new Date(dueDate).getTime();
    if (dueDateTimestamp <= Date.now()) {
      toast.error("Due date must be in the future");
      return;
    }

    setIsSubmitting(true);

    try {
      await createJob({
        title,
        description,
        page_count: pageCountNum,
        budget: budgetNum,
        due_date: dueDateTimestamp,
      });

      toast.success("Job posted successfully!");

      setTitle("");
      setDescription("");
      setPageCount("");
      setBudget("");
      setDueDate("");
    } catch (error) {
      toast.error("Failed to post job");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-2xl mx-auto space-y-8"
    >
      {/* Header */}
      <div>
        <h3 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-400">
          Post a New Job
        </h3>
        <p className="text-neutral-400">
          Create an assignment listing for writers to discover and accept.
        </p>
      </div>

      {/* Glass Form Container */}
      <div className="bg-neutral-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-2">
              Assignment Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., History 101 Essay"
              className="w-full px-4 py-3 rounded-xl bg-neutral-800/60 border border-white/10 text-white placeholder-neutral-500
              focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-2">
              Description *
            </label>
            <textarea
              rows={6}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide detailed requirements, topic, format, sources needed, etc."
              className="w-full px-4 py-3 rounded-xl bg-neutral-800/60 border border-white/10 text-white placeholder-neutral-500
              focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition resize-none"
            />
          </div>

          {/* Page Count + Budget */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-300 mb-2">
                Page Count *
              </label>
              <input
                type="number"
                value={pageCount}
                min="1"
                onChange={(e) => setPageCount(e.target.value)}
                placeholder="5"
                className="w-full px-4 py-3 rounded-xl bg-neutral-800/60 border border-white/10 text-white placeholder-neutral-500
                focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-300 mb-2">
                Budget (USD) *
              </label>
              <input
                type="number"
                value={budget}
                min="1"
                step="0.01"
                onChange={(e) => setBudget(e.target.value)}
                placeholder="100"
                className="w-full px-4 py-3 rounded-xl bg-neutral-800/60 border border-white/10 text-white placeholder-neutral-500
                focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition"
              />
            </div>
          </div>

          {/* Due Date */}
          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-2">
              Due Date *
            </label>
            <input
              type="datetime-local"
              value={dueDate}
              min={new Date().toISOString().slice(0, 16)}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-neutral-800/60 border border-white/10 text-white placeholder-neutral-500
              focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="
              w-full 
              py-3 
              rounded-xl 
              bg-blue-600 
              text-white 
              font-medium 
              hover:bg-blue-500 
              hover:shadow-[0_0_18px_rgba(59,130,246,0.5)]
              transition-all 
              duration-300
              disabled:opacity-50 disabled:cursor-not-allowed
            "
          >
            {isSubmitting ? "Posting..." : "Post Job"}
          </button>

        </form>
      </div>
    </motion.div>
  );
}

