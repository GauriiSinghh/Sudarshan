import React, { useState, useEffect } from "react";
import {
  Send,
  ClipboardPlus,
  Search,
  Filter,
  FileText,
  Eye,
  Download,
  Clock,
  CheckCircle,
  AlertCircle,
  Shield,
  AlertTriangle,
  Calendar,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { toast } from "react-toastify";
import ComplaintDetailsModal from "./ComplaintDetailsModal";
import { generateComplaintPDF } from "../../utils/pdfGenerator";

const ComplaintList = ({ onNewComplaint, refreshTrigger }) => {
  const {
    user,
    complaints,
    complaintsLoading,
    updateComplaintStatus,
    fetchComplaints,
  } = useAuth();

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const official = user?.role === "OFFICIAL";

  // Refresh complaints when refreshTrigger changes
  useEffect(() => {
    fetchComplaints();
  }, [refreshTrigger]);

  const filteredComplaints = complaints.filter((complaint) => {
    const matchesSearch =
      complaint.case_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.complaint_type
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      complaint.description?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || complaint.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return <Clock className="text-yellow-500" size={30} />;
      case "under_investigation":
        return <Shield className="text-blue-500" size={30} />;
      case "analyzing":
        return <AlertTriangle className="text-purple-500" size={30} />;
      case "resolved":
        return <CheckCircle className="text-green-500" size={30} />;
      case "closed":
        return <AlertCircle className="text-gray-500" size={30} />;
      default:
        return <Shield className="text-blue-500" size={30} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-600";
      case "under_investigation":
        return "bg-blue-600";
      case "analyzing":
        return "bg-purple-600";
      case "resolved":
        return "bg-green-600";
      case "closed":
        return "bg-gray-600";
      default:
        return "bg-blue-600";
    }
  };

  const handleStatusUpdate = async (complaintId, newStatus) => {
    if (!official) return;

    try {
      await updateComplaintStatus(complaintId, newStatus);
      // No need to call fetchComplaints here as it's handled in the context
    } catch (error) {
      console.error("Error updating status:", error);
      // Error is already handled in context
    }
  };

  const handleViewDetails = (complaint) => {
    console.log("Viewing complaint details:", complaint);
    setSelectedComplaint(complaint);
    setShowDetailsModal(true);
  };

  const handleDownloadPDF = async (complaint) => {
    try {
      await generateComplaintPDF(complaint);
      toast.success("PDF downloaded successfully");
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast.error("Failed to download PDF");
    }
  };

  const getComplaintProgress = (complaint) => {
    switch (complaint.status) {
      case "pending":
        return { percentage: 25, label: "Submitted" };
      case "analyzing":
        return { percentage: 50, label: "Analyzing" };
      case "under_investigation":
        return { percentage: 75, label: "Under Investigation" };
      case "resolved":
        return { percentage: 100, label: "Resolved" };
      case "closed":
        return { percentage: 100, label: "Closed" };
      default:
        return { percentage: 25, label: "Submitted" };
    }
  };

  const handleCloseModal = () => {
    setShowDetailsModal(false);
    setSelectedComplaint(null);
  };

  if (complaintsLoading) {
    return (
      <div className="flex justify-center items-center py-10">
        <div className="text-white">Loading complaints...</div>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-4xl font-michroma text-center mb-10 text-white flex items-center justify-center gap-3">
        <Send size={36} /> Complaints Management
      </h3>

      <div className="flex justify-between items-center mb-8">
        {!official && (
          <div
            onClick={onNewComplaint}
            className="inline-flex gap-2 justify-end items-center bg-gradient-to-r from-[#03023e] via-[#160078] to-[#7226ff] px-5 py-4 rounded-xl text-xl font-grot cursor-pointer text-white hover:opacity-90 transition-opacity"
          >
            <ClipboardPlus />
            <span>New Complaint</span>
          </div>
        )}

        <div className="flex gap-3">
          <div className="bg-[#171717] px-4 py-2 rounded-xl flex items-center gap-2">
            <Search size={20} className="text-white" />
            <input
              type="text"
              placeholder="Search cases..."
              className="bg-transparent outline-none text-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#171717] px-4 py-2 rounded-xl text-white outline-none"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="analyzing">Analyzing</option>
            <option value="under_investigation">Under Investigation</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        <div className="bg-[#171717] border border-white/10 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-white">
            {complaints.length}
          </div>
          <div className="text-gray-400 text-sm">Total</div>
        </div>
        <div className="bg-[#171717] border border-white/10 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-white">
            {complaints.filter((c) => c.status === "pending").length}
          </div>
          <div className="text-gray-400 text-sm">Pending</div>
        </div>
        <div className="bg-[#171717] border border-white/10 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-white">
            {complaints.filter((c) => c.status === "analyzing").length}
          </div>
          <div className="text-gray-400 text-sm">Analyzing</div>
        </div>
        <div className="bg-[#171717] border border-white/10 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-white">
            {
              complaints.filter((c) => c.status === "under_investigation")
                .length
            }
          </div>
          <div className="text-gray-400 text-sm">Investigating</div>
        </div>
        <div className="bg-[#171717] border border-white/10 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-white">
            {
              complaints.filter(
                (c) => c.status === "resolved" || c.status === "closed"
              ).length
            }
          </div>
          <div className="text-gray-400 text-sm">Resolved</div>
        </div>
      </div>

      {filteredComplaints.length === 0 ? (
        <div className="text-center py-10 text-white">
          <FileText size={48} className="mx-auto mb-4 opacity-50" />
          <p className="text-xl">No complaints found</p>
          {!official && (
            <p className="text-gray-400 mt-2">
              Create your first complaint to get started
            </p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 font-grot">
          {filteredComplaints.map((complaint) => {
            const progress = getComplaintProgress(complaint);
            return (
              <div
                key={complaint.id}
                className="p-6 flex justify-between rounded-xl shadow-lg text-white bg-[#171717] border border-white/10 hover:border-white/20 transition-colors"
              >
                <div className="flex-1">
                  {/* Header with Progress Bar */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex justify-center items-center gap-2">
                          {getStatusIcon(complaint.status)}
                          <h4 className="text-2xl font-bold mb-1">
                            {complaint.complaint_type}
                          </h4>
                        </div>
                      </div>
                      <p className="text-gray-400 mb-3">
                        <strong>Case Number:</strong> {complaint.case_number}
                      </p>

                      {/* Progress Bar */}
                      <div className="mb-3">
                        <div className="flex justify-between text-sm text-gray-400 mb-1">
                          <span>Progress</span>
                          <span>{progress.label}</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${progress.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <p className="mb-2">
                        <strong>Status:</strong>
                        <span
                          className={`ml-2 px-2 py-1 rounded text-xs ${getStatusColor(
                            complaint.status
                          )}`}
                        >
                          {complaint.status.replace("_", " ").toUpperCase()}
                        </span>
                      </p>
                      <p className="mb-2">
                        <strong>Severity:</strong>
                        <span className="ml-2 px-2 py-1 rounded text-xs bg-blue-500">
                          Analyzing...
                        </span>
                      </p>
                    </div>

                    <div>
                      <p className="mb-2">
                        <strong>Filed Date:</strong>{" "}
                        {new Date(complaint.created_at).toLocaleDateString()}
                      </p>
                      <p className="mb-2">
                        <strong>Incident Date:</strong>{" "}
                        {complaint.incident_date}
                      </p>
                      {complaint.assigned_official_id && (
                        <p className="mb-2">
                          <strong>Assigned To:</strong> Official #
                          {complaint.assigned_official_id}
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="mb-3">
                    <strong>Description:</strong> {complaint.description}
                  </p>

                  {/* File Count */}
                  {complaint.complaint_files &&
                    complaint.complaint_files.length > 0 && (
                      <p className="mb-3">
                        <strong>Attached Files:</strong>{" "}
                        {complaint.complaint_files.length} file(s)
                      </p>
                    )}

                  {/* Status update for officials */}
                  {official && (
                    <div className="mt-4">
                      <label className="text-sm text-gray-400">
                        Update Status:
                      </label>
                      <select
                        value={complaint.status}
                        onChange={(e) =>
                          handleStatusUpdate(complaint.id, e.target.value)
                        }
                        className="ml-2 bg-[#2a2a2a] text-white px-2 py-1 rounded text-sm"
                      >
                        <option value="pending">Pending</option>
                        <option value="analyzing">Analyzing</option>
                        <option value="under_investigation">
                          Under Investigation
                        </option>
                        <option value="resolved">Resolved</option>
                        <option value="closed">Closed</option>
                      </select>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-3">
                  <Eye
                    size={24}
                    className="hover:text-blue-400 text-white cursor-pointer transition-colors"
                    title="View Details"
                    onClick={() => handleViewDetails(complaint)}
                  />
                  <Download
                    size={24}
                    className="hover:text-green-400 text-white cursor-pointer transition-colors"
                    title="Download PDF Report"
                    onClick={() => handleDownloadPDF(complaint)}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Details Modal */}
      {showDetailsModal && (
        <ComplaintDetailsModal
          complaint={selectedComplaint}
          onClose={handleCloseModal}
          onDownloadPDF={() =>
            selectedComplaint && handleDownloadPDF(selectedComplaint)
          }
        />
      )}
    </div>
  );
};

export default ComplaintList;
