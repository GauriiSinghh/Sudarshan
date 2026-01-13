import jsPDF from "jspdf";

export const generateComplaintPDF = async (complaint) => {
  const doc = new jsPDF();

  // Style: Dark theme header with gradient colors
  doc.setFillColor(3, 2, 62); // Dark blue from your gradient
  doc.rect(0, 0, 210, 50, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont(undefined, "bold");
  doc.text("CYBER SECURITY COMPLAINT REPORT", 105, 25, { align: "center" });
  doc.setFontSize(12);
  doc.setFont(undefined, "normal");
  doc.text("Official Complaint Documentation", 105, 35, { align: "center" });

  // Style: Light gray background for content
  doc.setFillColor(245, 245, 245);
  doc.rect(0, 50, 210, 247, "F");

  // Reset text color for content
  doc.setTextColor(0, 0, 0);
  let yPosition = 70;

  // Style: Case details section with card-like styling
  doc.setFillColor(255, 255, 255);
  doc.rect(10, yPosition - 5, 190, 55, "F");
  doc.setDrawColor(200, 200, 200);
  doc.rect(10, yPosition - 5, 190, 55);

  doc.setFontSize(16);
  doc.setFont(undefined, "bold");
  doc.setTextColor(59, 130, 246); // Blue color
  doc.text("Case Details", 15, yPosition);
  yPosition += 5;

  doc.setFontSize(10);
  doc.setFont(undefined, "normal");
  doc.setTextColor(0, 0, 0);

  const caseDetails = [
    `Case Number: ${complaint.case_number || "N/A"}`,
    `Complaint Type: ${complaint.complaint_type || "N/A"}`,
    `Status: ${(complaint.status || "N/A").toUpperCase()}`,
    `Severity: Analyzing...`,
    `Filed Date: ${
      complaint.created_at
        ? new Date(complaint.created_at).toLocaleDateString()
        : "N/A"
    }`,
    `Incident Date: ${complaint.incident_date || "N/A"}`,
    `Incident Time: ${complaint.incident_time || "N/A"}`,
  ];

  caseDetails.forEach((detail, index) => {
    // Style: Make labels bold and values normal
    const parts = detail.split(":");
    doc.setFont(undefined, "bold");
    doc.text(parts[0] + ":", 15, yPosition);
    doc.setFont(undefined, "normal");
    doc.text(parts[1], 15 + doc.getTextWidth(parts[0] + ": "), yPosition);
    yPosition += 6;
  });

  yPosition += 15;

  // Style: Personal information section
  doc.setFillColor(255, 255, 255);
  doc.rect(10, yPosition - 5, 190, 50, "F");
  doc.setDrawColor(200, 200, 200);
  doc.rect(10, yPosition - 5, 190, 50);

  doc.setFontSize(16);
  doc.setFont(undefined, "bold");
  doc.setTextColor(59, 130, 246);
  doc.text("Personal Information", 15, yPosition);
  yPosition += 5;

  doc.setFontSize(10);
  doc.setFont(undefined, "normal");
  doc.setTextColor(0, 0, 0);

  const personalInfo = [
    `Full Name: ${complaint.full_name || "N/A"}`,
    `Contact Number: ${complaint.contact_number || "N/A"}`,
    `Email: ${complaint.email || "N/A"}`,
    `Area: ${complaint.area || "N/A"}`,
    `City: ${complaint.city || "N/A"}`,
    `State: ${complaint.state || "N/A"}`,
    `Postal Code: ${complaint.postal_code || "N/A"}`,
  ];

  personalInfo.forEach((info) => {
    const parts = info.split(":");
    doc.setFont(undefined, "bold");
    doc.text(parts[0] + ":", 15, yPosition);
    doc.setFont(undefined, "normal");
    doc.text(parts[1], 15 + doc.getTextWidth(parts[0] + ": "), yPosition);
    yPosition += 6;
  });

  yPosition += 15;

  // Style: Incident description section
  doc.setFillColor(255, 255, 255);
  const incidentText = doc.splitTextToSize(
    complaint.description || "No description provided",
    170
  );
  const incidentHeight = Math.max(40, incidentText.length * 6 + 25);
  doc.rect(10, yPosition - 5, 190, incidentHeight, "F");
  doc.setDrawColor(200, 200, 200);
  doc.rect(10, yPosition - 5, 190, incidentHeight);

  doc.setFontSize(16);
  doc.setFont(undefined, "bold");
  doc.setTextColor(59, 130, 246);
  doc.text("Incident Description", 15, yPosition);
  yPosition += 10;

  doc.setFontSize(10);
  doc.setFont(undefined, "normal");
  doc.setTextColor(0, 0, 0);

  incidentText.forEach((line) => {
    doc.text(line, 15, yPosition);
    yPosition += 6;
  });

  yPosition += 10;

  // Style: Evidence information section
  doc.setFillColor(255, 255, 255);
  const evidenceText = doc.splitTextToSize(
    complaint.evidence_description || "No evidence description provided",
    170
  );
  const evidenceHeight = Math.max(40, evidenceText.length * 6 + 35);
  doc.rect(10, yPosition - 5, 190, evidenceHeight, "F");
  doc.setDrawColor(200, 200, 200);
  doc.rect(10, yPosition - 5, 190, evidenceHeight);

  doc.setFontSize(16);
  doc.setFont(undefined, "bold");
  doc.setTextColor(59, 130, 246);
  doc.text("Evidence Information", 15, yPosition);
  yPosition += 10;

  doc.setFontSize(10);
  doc.setFont(undefined, "normal");
  doc.setTextColor(0, 0, 0);

  doc.setFont(undefined, "bold");
  doc.text("Evidence Type:", 15, yPosition);
  doc.setFont(undefined, "normal");
  doc.text(
    complaint.evidence_type || "N/A",
    15 + doc.getTextWidth("Evidence Type: "),
    yPosition
  );
  yPosition += 10;

  doc.setFont(undefined, "bold");
  doc.text("Evidence Description:", 15, yPosition);
  yPosition += 6;

  doc.setFont(undefined, "normal");
  evidenceText.forEach((line) => {
    doc.text(line, 15, yPosition);
    yPosition += 6;
  });

  // Style: File attachments section
  if (complaint.complaint_files && complaint.complaint_files.length > 0) {
    yPosition += 10;

    doc.setFillColor(255, 255, 255);
    const filesHeight = complaint.complaint_files.length * 6 + 25;
    doc.rect(10, yPosition - 5, 190, filesHeight, "F");
    doc.setDrawColor(200, 200, 200);
    doc.rect(10, yPosition - 5, 190, filesHeight);

    doc.setFontSize(16);
    doc.setFont(undefined, "bold");
    doc.setTextColor(59, 130, 246);
    doc.text("Attached Files", 15, yPosition);
    yPosition += 10;

    doc.setFontSize(10);
    doc.setFont(undefined, "normal");
    doc.setTextColor(0, 0, 0);

    complaint.complaint_files.forEach((file) => {
      // Style: File entries with bullet points
      doc.setTextColor(59, 130, 246);
      doc.text("•", 15, yPosition);
      doc.setTextColor(0, 0, 0);
      doc.text(
        `${file.file_name} (${formatFileSize(file.file_size)})`,
        20,
        yPosition
      );
      yPosition += 6;
    });
  }

  // Style: Footer
  doc.setFontSize(8);
  doc.setTextColor(100, 100, 100);
  doc.text(
    `Generated on ${new Date().toLocaleDateString()} • ${
      complaint.case_number || "Complaint Report"
    }`,
    105,
    285,
    { align: "center" }
  );

  // Save the PDF
  doc.save(`${complaint.case_number || "complaint"}_report.pdf`);
};

// Helper function to format file size
const formatFileSize = (bytes) => {
  if (!bytes) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

// Add getTextWidth method if it doesn't exist
if (typeof jsPDF.prototype.getTextWidth === "undefined") {
  jsPDF.prototype.getTextWidth = function (text) {
    return (
      (this.getStringUnitWidth(text) * this.internal.getFontSize()) /
      this.internal.scaleFactor
    );
  };
}
