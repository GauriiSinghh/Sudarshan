import React from "react";
import MacbookBrowser from "../../components/MacbookBrowser";
import { ArrowBigLeftDash, ArrowBigRightDash } from "lucide-react";
import flow from "../../../public/Flow.drawio.svg";
import flow2 from "../../../public/Flow2.svg";

const HowItWorks = () => {
  return (
    <div className="relative w-full min-h-[100vh] h-auto font-grot py-20 overflow-hidden bg-black">
      {/* Top Corners */}
      <div className="absolute top-40 -left-40 w-[500px] h-[500px] bg-gradient-to-br from-[#7226ff] via-[#160078] to-transparent rounded-full blur-3xl opacity-60"></div>
      <div className="absolute top-40 -right-40 w-[500px] h-[500px] bg-gradient-to-bl from-[#7226ff] via-[#160078] to-transparent rounded-full blur-3xl opacity-60"></div>

      {/* Bottom Corners */}
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-gradient-to-tr from-[#7226ff] via-[#160078] to-transparent rounded-full blur-3xl opacity-60"></div>
      <div className="absolute -bottom-40 -right-60 w-[500px] h-[500px] bg-gradient-to-tl from-[#7226ff] via-[#160078] to-transparent rounded-full blur-3xl opacity-60"></div>

      {/* 🔹 Heading */}
      <h1 className="text-center font-black text-5xl font-michroma relative z-10">
        How It{" "}
        <span className="bg-gradient-to-r from-[white] via-[blue] to-[white] bg-clip-text text-transparent">
          Works
        </span>{" "}
        ?
      </h1>

      {/* 🔹 Steps Section */}
      <div className="mt-20 px-16 space-y-24 relative z-10">
        {/* STEP 1 */}
        <div className="flex justify-between items-start gap-10">
          <MacbookBrowser />
          <div className="flex justify-start items-end flex-col">
            <h1 className="text-6xl text-center font-michroma mb-8 bg-gradient-to-r from-[white] via-[#4361ee] to-[white] bg-clip-text text-transparent">
              Step 1
            </h1>
            <p className="text-3xl bg-[#171717] px-5 py-3 rounded-xl border border-white/20 flex justify-center items-center gap-2 mb-10">
              <ArrowBigLeftDash size={52} />
              Submit a Complaint
            </p>
            <div>
              <p className="text-xl font-semibold mb-2">
                User will need to submit these details.
              </p>
              <ul className="flex flex-col justify-center items-start list-decimal ml-5">
                <li>Personal Details</li>
                <li>Case Details</li>
                <li>Suspect Details (if any)</li>
                <li>Evidence Details</li>
              </ul>
            </div>
          </div>
        </div>

        {/* STEP 2 */}
        <div className="flex justify-between items-start gap-10">
          <div className="flex justify-start items-start flex-col">
            <h1 className="text-6xl text-center font-michroma mb-8 bg-gradient-to-r from-[white] via-[#4361ee] to-[white] bg-clip-text text-transparent">
              Step 2
            </h1>
            <p className="text-3xl bg-[#171717] px-5 py-3 rounded-xl border border-white/20 flex justify-center items-center gap-2 mb-10">
              Reported Complaint Analysis
              <ArrowBigRightDash size={52} />
            </p>
            <div className="max-w-3xl w-full">
              <p className="text-xl font-semibold mb-2">AI Analysis Process</p>
              <ul className="flex flex-col justify-center items-start list-decimal ml-5 max-w-xl gap-1">
                <li>
                  Multi-Scan Engine: Simultaneously checks URLs, files, text,
                  and images
                </li>
                <li>
                  Threat Intelligence: Compares against global malware databases
                  and defence-specific threat patterns
                </li>
                <li>
                  Behavior Analysis: Detects suspicious patterns, social
                  engineering, and malicious intent
                </li>
                <li>
                  Risk Scoring: Assigns priority level
                  (Low/Medium/High/Critical) based on threat severity and user
                  profile
                </li>
              </ul>
            </div>
          </div>

          <img src={flow} alt="Workflow Diagram" width="40%" />
        </div>

        {/* STEP 3 */}
        <div className="flex justify-between items-start gap-10">
          <img src={flow2} alt="Workflow Diagram" width="60%" />
          <div className="flex justify-start items-end flex-col">
            <h1 className="text-6xl text-center font-michroma mb-8 bg-gradient-to-r from-[white] via-[#4361ee] to-[white] bg-clip-text text-transparent">
              Step 3
            </h1>
            <p className="text-3xl bg-[#171717] px-5 py-3 rounded-xl border border-white/20 flex justify-center items-center gap-2 mb-10">
              <ArrowBigLeftDash size={52} />
              Necessary Actions Taken
            </p>
            <div className="max-w-xl">
              <p className="text-xl font-semibold mb-2">
                Immediate Action Will be Taken
              </p>
              <ul className="flex flex-col justify-center items-start list-decimal ml-5">
                <li>
                  Immediate User Alert: Send real-time safety instructions and
                  emergency contacts
                </li>
                <li>
                  CERT-Army Escalation: Auto-prioritize incidents based on risk
                  score to analyst dashboard
                </li>
                <li>
                  Incident Tracking: Create case number and enable status
                  monitoring until resolution
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
