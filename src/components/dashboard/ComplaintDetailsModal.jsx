import React from "react";
import {
  X,
  Download,
  User,
  Calendar,
  Phone,
  Mail,
  MapPin,
  FileText,
  Shield,
  AlertTriangle,
  Clock,
  CheckCircle,
} from "lucide-react";

const ComplaintDetailsModal = ({ complaint, onClose, onDownloadPDF }) => {
  if (!complaint || typeof complaint !== "object") {
    return (
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <div className="bg-[#171717] border border-white/10 rounded-xl p-6 max-w-md w-full">
          <div className="text-center">
            <AlertTriangle className="mx-auto text-yellow-500 mb-4" size={48} />
            <h3 className="text-xl font-bold text-white mb-2">
              Complaint Not Found
            </h3>
            <p className="text-gray-400 mb-4">
              The complaint details could not be loaded.
            </p>
            <button
              onClick={onClose}
              className="bg-gray-600 hover:bg-gray-700 px-6 py-2 rounded-lg text-white transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  const getStatusIcon = (status) => {
    if (!status) return <Shield className="text-blue-500" size={20} />;

    switch (status) {
      case "pending":
        return <Clock className="text-yellow-500" size={20} />;
      case "under_investigation":
        return <Shield className="text-blue-500" size={20} />;
      case "analyzing":
        return <AlertTriangle className="text-purple-500" size={20} />;
      case "resolved":
        return <CheckCircle className="text-green-500" size={20} />;
      case "closed":
        return <CheckCircle className="text-gray-500" size={20} />;
      default:
        return <Shield className="text-blue-500" size={20} />;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-[#171717] border border-white/10 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            {getStatusIcon(complaint.status)}
            <div>
              <h2 className="text-2xl font-bold text-white">
                {complaint.complaint_type || "Unknown Complaint Type"}
              </h2>
              <p className="text-gray-400">
                {complaint.case_number || "No Case Number"}
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={onDownloadPDF}
              className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded-lg text-white transition-colors"
            >
              <Download size={18} />
              Download PDF
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            >
              <X size={24} className="text-gray-400" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Personal Details */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <User size={20} className="text-blue-400" />
                Personal Information
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Full Name:</span>
                  <span className="text-white">
                    {complaint.full_name || "N/A"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Contact:</span>
                  <span className="text-white">
                    {complaint.contact_number || "N/A"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Email:</span>
                  <span className="text-white">{complaint.email || "N/A"}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <MapPin size={20} className="text-green-400" />
                Address Information
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">Area:</span>
                  <span className="text-white">{complaint.area || "N/A"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">City:</span>
                  <span className="text-white">{complaint.city || "N/A"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">State:</span>
                  <span className="text-white">{complaint.state || "N/A"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Postal Code:</span>
                  <span className="text-white">
                    {complaint.postal_code || "N/A"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Incident Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Calendar size={20} className="text-yellow-400" />
              Incident Details
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex justify-between">
                <span className="text-gray-400">Incident Date:</span>
                <span className="text-white">
                  {complaint.incident_date || "N/A"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Incident Time:</span>
                <span className="text-white">
                  {complaint.incident_time || "N/A"}
                </span>
              </div>
            </div>
            <div>
              <span className="text-gray-400 block mb-2">Description:</span>
              <p className="text-white bg-[#212121] p-4 rounded-lg">
                {complaint.description || "No description provided"}
              </p>
            </div>
          </div>

          {/* Evidence */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <FileText size={20} className="text-purple-400" />
              Evidence Information
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex justify-between">
                <span className="text-gray-400">Evidence Type:</span>
                <span className="text-white">
                  {complaint.evidence_type || "N/A"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Severity:</span>
                <span className="text-blue-400 font-semibold">
                  Analyzing...
                </span>
              </div>
            </div>
            <div>
              <span className="text-gray-400 block mb-2">
                Evidence Description:
              </span>
              <p className="text-white bg-[#212121] p-4 rounded-lg">
                {complaint.evidence_description ||
                  "No evidence description provided"}
              </p>
            </div>
          </div>

          {/* Files */}
          {complaint.complaint_files &&
            complaint.complaint_files.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <FileText size={20} className="text-red-400" />
                  Attached Files ({complaint.complaint_files.length})
                </h3>
                <div className="grid gap-2">
                  {complaint.complaint_files.map((file) => (
                    <div
                      key={file.id}
                      className="flex items-center justify-between bg-[#212121] p-3 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <FileText size={18} className="text-blue-400" />
                        <span className="text-white">{file.file_name}</span>
                      </div>
                      <a
                        href={file.public_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
                      >
                        View File
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetailsModal;
