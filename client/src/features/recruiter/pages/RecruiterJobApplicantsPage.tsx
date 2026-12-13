import { useParams } from "react-router-dom";
import CompanyApplicationsPanel from "../components/CompanyApplicationsPanel";

function RecruiterJobApplicantsPage() {
  const { jobId = "" } = useParams();

  return <CompanyApplicationsPanel jobId={jobId} />;
}

export default RecruiterJobApplicantsPage;
