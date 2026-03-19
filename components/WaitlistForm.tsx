"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Loader2, Mail } from "lucide-react";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [hasJoined, setHasJoined] = useState(false);

  useEffect(() => {
    // Check localStorage for previous submission
    const joined = localStorage.getItem("akshar-careers-waitlist-joined");
    if (joined === "true") {
      setHasJoined(true);
      setStatus("success");
    }
  }, []);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!email) {
      setErrorMessage("Email is required");
      setStatus("error");
      return;
    }

    if (!validateEmail(email)) {
      setErrorMessage("Please enter a valid email address");
      setStatus("error");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, name: name || undefined }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as
          | { error?: string }
          | null;
        throw new Error(data?.error || "Failed to join waitlist");
      }

      setStatus("success");
      localStorage.setItem("akshar-careers-waitlist-joined", "true");
      setHasJoined(true);
      setEmail("");
      setName("");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <section
      id="waitlist"
      className="py-24 sm:py-32 relative"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Join the <span className="gradient-text">Waitlist</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Be among the first to access exclusive opportunities when we launch.
            Get notified and start your career journey with us.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="max-w-2xl mx-auto"
        >
          {status === "success" ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-8 bg-teal/20 border border-teal/50 rounded-3xl text-center"
            >
              <CheckCircle className="text-teal mx-auto mb-4" size={48} />
              <h3 className="text-2xl font-bold mb-2 text-text-primary">
                You're on the list!
              </h3>
              <p className="text-text-secondary">
                We'll notify you as soon as AksharCareers launches. Get ready
                to start your career journey!
              </p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="p-8 bg-white/5 border border-white/10 rounded-3xl space-y-6"
            >
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-text-primary mb-2"
                >
                  Email Address <span className="text-orange">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  aria-invalid={status === "error" ? true : undefined}
                  aria-describedby={status === "error" ? "waitlist-error" : undefined}
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-2xl text-text-primary placeholder-text-secondary focus:outline-none focus:border-teal focus:ring-2 focus:ring-teal/20 transition-all"
                  disabled={status === "loading"}
                />
              </div>

              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-text-primary mb-2"
                >
                  Name (Optional)
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-2xl text-text-primary placeholder-text-secondary focus:outline-none focus:border-teal focus:ring-2 focus:ring-teal/20 transition-all"
                  disabled={status === "loading"}
                />
              </div>

              {status === "error" && errorMessage && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  id="waitlist-error"
                  role="alert"
                  className="text-orange text-sm"
                >
                  {errorMessage}
                </motion.p>
              )}

              <motion.button
                type="submit"
                disabled={status === "loading"}
                className="w-full px-8 py-4 bg-gradient-to-r from-teal to-teal-light rounded-2xl text-white font-semibold text-lg shadow-glow-teal flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: status === "loading" ? 1 : 1.02 }}
                whileTap={{ scale: status === "loading" ? 1 : 0.98 }}
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Joining...
                  </>
                ) : (
                  <>
                    <Mail size={20} />
                    Join Waitlist
                  </>
                )}
              </motion.button>

              <p className="text-xs text-text-secondary text-center">
                By joining, you agree to receive updates about AksharCareers.
                We respect your privacy and won't spam you.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
