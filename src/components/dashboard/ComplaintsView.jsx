import React, { useState } from "react";
import ComplaintForm from "./ComplaintForm";
import ComplaintList from "./ComplaintList";

const ComplaintsView = () => {
  const [isComplaintFormActive, setIsComplaintFormActive] = useState(false);

  return (
    <div className="relative w-full">
      {isComplaintFormActive ? (
        <ComplaintForm onClose={() => setIsComplaintFormActive(false)} />
      ) : (
        <ComplaintList onNewComplaint={() => setIsComplaintFormActive(true)} />
      )}
    </div>
  );
};

export default ComplaintsView;
