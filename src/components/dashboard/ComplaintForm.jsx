import React, { useState } from "react";
import {
  X,
  MoveRight,
  CircleCheckBig,
  Upload,
  FileText,
  Trash2,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { toast } from "react-toastify";

const ComplaintForm = ({ onClose, onComplaintSubmitted }) => {
  const [step, setStep] = useState(1);
  const [uploading, setUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const { user, createComplaint, uploadComplaintFiles } = useAuth();

  const [formData, setFormData] = useState({
    fullName: user?.full_name || "",
    contactNumber: user?.phone_number || "",
    email: user?.email || "",
    area: user?.user_address || "",
    city: user?.city || "",
    state: user?.state || "",
    postalCode: user?.postal_code || "",
    complaintType: "",
    incidentDate: "",
    incidentTime: "",
    description: "",
    suspectName: "",
    suspectContact: "",
    suspectEmail: "",
    suspectRelation: "",
    evidenceType: "",
    evidenceDescription: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileUpload = async (e) => {
    try {
      const files = Array.from(e.target.files);
      if (files.length === 0) return;

      setUploading(true);

      // Store files locally for now, will upload when complaint is submitted
      const newFiles = files.map((file) => ({
        file, // Store the actual file object
        name: file.name,
        type: file.type,
        size: file.size,
        id: Math.random().toString(36).substring(2),
        preview: URL.createObjectURL(file), // For preview purposes
      }));

      setUploadedFiles((prev) => [...prev, ...newFiles]);
      toast.success(`Added ${files.length} file(s) for upload`);
    } catch (error) {
      console.error("File upload error:", error);
      toast.error("Failed to add files");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const removeFile = (fileId) => {
    const fileToRemove = uploadedFiles.find((file) => file.id === fileId);
    if (fileToRemove?.preview) {
      URL.revokeObjectURL(fileToRemove.preview); // Clean up preview URL
    }
    setUploadedFiles((prev) => prev.filter((file) => file.id !== fileId));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (step < 4) {
      setStep(step + 1);
      return;
    }

    try {
      setSubmitting(true);

      console.log("Submitting complaint with user:", user);

      // Prepare complaint data
      const complaintData = {
        full_name: formData.fullName,
        contact_number: formData.contactNumber,
        email: formData.email,
        area: formData.area,
        city: formData.city,
        state: formData.state,
        postal_code: formData.postalCode,
        complaint_type: formData.complaintType,
        incident_date: formData.incidentDate,
        incident_time: formData.incidentTime,
        description: formData.description,
        suspect_name: formData.suspectName,
        suspect_contact: formData.suspectContact,
        suspect_email: formData.suspectEmail,
        suspect_relation: formData.suspectRelation,
        evidence_type: formData.evidenceType,
        evidence_description: formData.evidenceDescription,
        status: "pending",
        severity: "medium",
      };

      // Create complaint using AuthContext method
      const { data: complaint, error: complaintError } = await createComplaint(
        complaintData
      );

      if (complaintError) {
        console.error("Complaint submission error:", complaintError);
        toast.error("Failed to submit complaint");
        return;
      }

      console.log("Complaint submitted successfully:", complaint);

      // Upload files if any
      if (uploadedFiles.length > 0 && complaint) {
        const actualFiles = uploadedFiles.map((file) => file.file);
        await uploadComplaintFiles(complaint.id, actualFiles);
      }

      // Reset form
      resetForm();

      if (onComplaintSubmitted) {
        onComplaintSubmitted();
      }

      onClose();
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("Failed to submit complaint");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setStep(1);
    setFormData({
      fullName: user?.full_name || "",
      contactNumber: user?.phone_number || "",
      email: user?.email || "",
      area: user?.user_address || "",
      city: user?.city || "",
      state: user?.state || "",
      postalCode: user?.postal_code || "",
      complaintType: "",
      incidentDate: "",
      incidentTime: "",
      description: "",
      suspectName: "",
      suspectContact: "",
      suspectEmail: "",
      suspectRelation: "",
      evidenceType: "",
      evidenceDescription: "",
    });
    setUploadedFiles([]);
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const stepTitles = {
    1: "Personal Details",
    2: "Complaint Details",
    3: "Suspect Information",
    4: "Evidence Submission",
  };

  const complaintTypes = [
    "Phishing Attack",
    "Malware Infection",
    "Data Breach",
    "Social Engineering",
    "Identity Theft",
    "Financial Fraud",
    "Network Intrusion",
    "Other",
  ];

  const evidenceTypes = [
    "Screenshot",
    "Email",
    "Text Message",
    "Document",
    "URL/Link",
    "Audio Recording",
    "Video Recording",
    "Log Files",
  ];

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const renderFormStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="w-full mt-5 px-24 flex">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5 w-full"
            >
              <label className="flex flex-col gap-2 text-white">
                Full Name
                <input
                  onChange={handleChange}
                  value={formData.fullName}
                  className="outline-none bg-[#212121] border-white/50 border px-5 py-3 rounded-md text-white"
                  type="text"
                  placeholder="Enter your fullname..."
                  required
                  name="fullName"
                />
              </label>
              <label className="flex flex-col gap-2 text-white">
                Contact Number
                <input
                  onChange={handleChange}
                  value={formData.contactNumber}
                  className="outline-none bg-[#212121] border-white/50 border px-5 py-3 rounded-md text-white"
                  type="text"
                  placeholder="Enter your contact number..."
                  required
                  name="contactNumber"
                />
              </label>
              <label className="flex flex-col gap-2 text-white">
                Email
                <input
                  onChange={handleChange}
                  value={formData.email}
                  className="outline-none bg-[#212121] border-white/50 border px-5 py-3 rounded-md text-white"
                  type="email"
                  placeholder="Enter your email address..."
                  required
                  name="email"
                />
              </label>
              <p className="text-center text-white">Address</p>
              <div className="flex w-full justify-center items-center gap-5">
                <label className="flex flex-col gap-2 text-white">
                  Area
                  <input
                    onChange={handleChange}
                    value={formData.area}
                    className="outline-none bg-[#212121] border-white/50 border px-5 py-3 rounded-md min-h-8 text-white"
                    type="text"
                    placeholder="Village/Town"
                    required
                    name="area"
                  />
                </label>
                <label className="flex flex-col gap-2 text-white">
                  City
                  <input
                    onChange={handleChange}
                    value={formData.city}
                    className="outline-none bg-[#212121] border-white/50 border px-5 py-3 rounded-md text-white"
                    type="text"
                    placeholder="City"
                    required
                    name="city"
                  />
                </label>
              </div>
              <div className="flex w-full justify-center items-center gap-5">
                <label className="flex flex-col gap-2 text-white">
                  State
                  <input
                    onChange={handleChange}
                    value={formData.state}
                    className="outline-none bg-[#212121] border-white/50 border px-5 py-3 rounded-md text-white"
                    type="text"
                    placeholder="State"
                    required
                    name="state"
                  />
                </label>
                <label className="flex flex-col gap-2 text-white">
                  Postal Code
                  <input
                    onChange={handleChange}
                    value={formData.postalCode}
                    className="outline-none bg-[#212121] border-white/50 border px-5 py-3 rounded-md text-white"
                    type="text"
                    placeholder="PostalCode"
                    required
                    name="postalCode"
                  />
                </label>
              </div>
              <div className="flex gap-3 mt-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="bg-gray-600 text-white py-3 rounded-xl w-1/2"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-white text-black py-3 rounded-xl w-1/2"
                >
                  Next
                </button>
              </div>
            </form>
          </div>
        );

      case 2:
        return (
          <div className="w-full mt-5 px-28 flex">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5 w-full"
            >
              <label className="flex flex-col gap-2 text-white">
                Complaint Type
                <select
                  onChange={handleChange}
                  value={formData.complaintType}
                  className="outline-none bg-[#212121] border-white/50 border px-5 py-3 rounded-md text-white"
                  required
                  name="complaintType"
                >
                  <option value="">Select complaint type</option>
                  {complaintTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <div className="flex justify-center items-center gap-5">
                <label className="flex flex-col gap-2 text-white">
                  Incident Date
                  <input
                    onChange={handleChange}
                    value={formData.incidentDate}
                    className="outline-none bg-[#212121] border-white/50 border px-5 py-3 rounded-md text-white"
                    type="date"
                    required
                    name="incidentDate"
                  />
                </label>
                <label className="flex flex-col gap-2 text-white">
                  Incident Time
                  <input
                    onChange={handleChange}
                    value={formData.incidentTime}
                    className="outline-none bg-[#212121] border-white/50 border px-5 py-3 rounded-md text-white"
                    type="time"
                    required
                    name="incidentTime"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-2 text-white">
                Description
                <textarea
                  onChange={handleChange}
                  value={formData.description}
                  className="outline-none bg-[#212121] border-white/50 border px-5 py-3 rounded-md min-h-[100px] text-white"
                  placeholder="Describe the incident in detail..."
                  required
                  name="description"
                />
              </label>

              <div className="flex gap-3 mt-3">
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="bg-gray-600 text-white py-3 rounded-xl w-1/2"
                >
                  Previous
                </button>
                <button
                  type="submit"
                  className="bg-white text-black py-3 rounded-xl w-1/2"
                >
                  Next
                </button>
              </div>
            </form>
          </div>
        );

      case 3:
        return (
          <div className="w-full mt-5 px-28 flex">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5 w-full"
            >
              <label className="flex flex-col gap-2 text-white">
                Suspect Name (if known)
                <input
                  onChange={handleChange}
                  value={formData.suspectName}
                  className="outline-none bg-[#212121] border-white/50 border px-5 py-3 rounded-md text-white"
                  type="text"
                  placeholder="Enter suspect name..."
                  name="suspectName"
                />
              </label>

              <label className="flex flex-col gap-2 text-white">
                Suspect Contact
                <input
                  onChange={handleChange}
                  value={formData.suspectContact}
                  className="outline-none bg-[#212121] border-white/50 border px-5 py-3 rounded-md text-white"
                  type="text"
                  placeholder="Enter suspect contact..."
                  name="suspectContact"
                />
              </label>

              <label className="flex flex-col gap-2 text-white">
                Suspect Email
                <input
                  onChange={handleChange}
                  value={formData.suspectEmail}
                  className="outline-none bg-[#212121] border-white/50 border px-5 py-3 rounded-md text-white"
                  type="email"
                  placeholder="Enter suspect email..."
                  name="suspectEmail"
                />
              </label>

              <label className="flex flex-col gap-2 text-white">
                Relationship with Suspect
                <input
                  onChange={handleChange}
                  value={formData.suspectRelation}
                  className="outline-none bg-[#212121] border-white/50 border px-5 py-3 rounded-md text-white"
                  type="text"
                  placeholder="How do you know the suspect?"
                  name="suspectRelation"
                />
              </label>

              <div className="flex gap-3 mt-3">
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="bg-gray-600 text-white py-3 rounded-xl w-1/2"
                >
                  Previous
                </button>
                <button
                  type="submit"
                  className="bg-white text-black py-3 rounded-xl w-1/2"
                >
                  Next
                </button>
              </div>
            </form>
          </div>
        );

      case 4:
        return (
          <div className="w-full mt-5 px-28 flex">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5 w-full"
            >
              <label className="flex flex-col gap-2 text-white">
                Evidence Type
                <select
                  onChange={handleChange}
                  value={formData.evidenceType}
                  className="outline-none bg-[#212121] border-white/50 border px-5 py-3 rounded-md text-white"
                  required
                  name="evidenceType"
                >
                  <option value="">Select evidence type</option>
                  {evidenceTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-2 text-white">
                Evidence Description
                <textarea
                  onChange={handleChange}
                  value={formData.evidenceDescription}
                  className="outline-none bg-[#212121] border-white/50 border px-5 py-3 rounded-md min-h-[100px] text-white"
                  placeholder="Describe the evidence you have..."
                  required
                  name="evidenceDescription"
                />
              </label>

              <label className="flex flex-col gap-2 text-white">
                Upload Files
                <div className="relative">
                  <input
                    type="file"
                    multiple
                    onChange={handleFileUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    accept=".jpg,.jpeg,.png,.gif,.pdf,.txt,.doc,.docx,.mp4,.mpeg,.mov,.mp3,.wav"
                    disabled={uploading}
                  />
                  <div
                    className={`outline-none bg-[#212121] border-white/50 border px-5 py-3 rounded-md flex items-center gap-3 cursor-pointer text-white ${
                      uploading ? "opacity-50" : ""
                    }`}
                  >
                    <Upload size={20} />
                    <span>
                      {uploading
                        ? "Uploading..."
                        : "Click to upload evidence files"}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-gray-400 mt-1">
                  Supported formats: Images, PDF, Documents, Videos, Audio (Max
                  10MB each)
                </p>
              </label>

              {uploadedFiles.length > 0 && (
                <div className="mt-4">
                  <h4 className="text-white mb-2">Files to be uploaded:</h4>
                  <div className="space-y-2">
                    {uploadedFiles.map((file) => (
                      <div
                        key={file.id}
                        className="flex items-center justify-between bg-[#2a2a2a] p-3 rounded-md"
                      >
                        <div className="flex items-center gap-3">
                          <FileText size={20} className="text-blue-400" />
                          <div>
                            <p className="text-white text-sm">{file.name}</p>
                            <p className="text-gray-400 text-xs">
                              {formatFileSize(file.size)}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFile(file.id)}
                          className="text-red-400 hover:text-red-300"
                          disabled={uploading}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3 mt-3">
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="bg-gray-600 text-white py-3 rounded-xl w-1/2"
                >
                  Previous
                </button>
                <button
                  type="submit"
                  disabled={submitting || uploading}
                  className="bg-white text-black py-3 rounded-xl w-1/2 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {submitting ? "Submitting..." : "Submit Complaint"}
                </button>
              </div>
            </form>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="absolute w-full h-auto min-h-[50vh] pb-5 font-grot">
      <div className="bg-[#171717] py-10 px-5 rounded-xl">
        <div
          onClick={onClose}
          className="absolute top-5 right-5 cursor-pointer text-white"
        >
          <X size={30} />
        </div>
        <h1 className="text-3xl text-center font-michroma text-white">
          Complaint Form
        </h1>
        <p className="text-center mt-2 text-white/50">
          Please fill all the fields carefully.
        </p>
        <div className="mt-8 flex justify-between items-center px-10">
          {[1, 2, 3, 4].map((stepNum) => (
            <React.Fragment key={stepNum}>
              <div className="flex flex-col justify-center items-center">
                <div className="w-12 h-12 rounded-full bg-[#171717] flex justify-center items-center border-white/50 border text-white">
                  {step > stepNum ? <CircleCheckBig /> : stepNum}
                </div>
                <span className="text-[12px] mt-2 text-white">
                  {stepTitles[stepNum]}
                </span>
              </div>
              {stepNum < 4 && (
                <div className="-translate-y-3 text-white">
                  <MoveRight strokeWidth={1.5} size={40} />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        <h3 className="text-center mt-5 mb-5 flex justify-center items-center gap-2 text-white">
          <span>Current Step </span> <MoveRight />{" "}
          <span> {stepTitles[step]}</span>
        </h3>

        {renderFormStep()}
      </div>
    </div>
  );
};

export default ComplaintForm;
