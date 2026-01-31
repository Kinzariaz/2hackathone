import { useSearchParams } from "react-router-dom";
import { useState } from "react";

import ResumeForm from "../components/resume/ResumeForm.jsx";
import LivePreview from "../components/resume/LivePreview.jsx";

const CreateResume = () => {

  const [params] = useSearchParams();
  const template = params.get("template") || "classic";

  const [data, setData] = useState({
    personal: {},
    summary: "",
    skills: [],
    education: [],
    experience: [],
    projects: [],
    languages: [],
    template
  });

  return (
    <div className="container-fluid">
      <div className="row" style={{ height: "100vh" }}>

        <div className="col-md-6 border-end overflow-auto">
          <ResumeForm data={data} setData={setData} />
        </div>

        <div className="col-md-6 bg-light overflow-auto">
          <LivePreview data={data} />
        </div>

      </div>
    </div>
  );
};

export default CreateResume;
