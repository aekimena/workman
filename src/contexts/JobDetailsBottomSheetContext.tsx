import React, { createContext, useContext, useState, useCallback } from "react";

type JobDetailsContextType = {
  jobId: string | null;
  openJobSheet: (id: string) => void;
  closeJobSheet: () => void;
};

const JobDetailsContext = createContext<JobDetailsContextType | undefined>(
  undefined
);

export const JobDetailsProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [jobId, setJobId] = useState<string | null>(null);

  const openJobSheet = useCallback((id: string) => {
    setJobId(id);
  }, []);

  const closeJobSheet = useCallback(() => {
    setJobId(null);
  }, []);

  return (
    <JobDetailsContext.Provider value={{ jobId, openJobSheet, closeJobSheet }}>
      {children}
    </JobDetailsContext.Provider>
  );
};

export const useJobSheet = () => {
  const context = useContext(JobDetailsContext);
  if (!context)
    throw new Error("useJobSheet must be used within JobDetailsProvider");
  return context;
};
