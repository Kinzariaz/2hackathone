import { useNavigate } from "react-router-dom";
import { HiOutlineDocumentAdd, HiOutlineUpload } from "react-icons/hi";

const Home = () => {

  const navigate = useNavigate();

  return (
    <div style={{ background: "#f3f6fb", minHeight: "100vh" }}>
      <div className="container py-5">
        <div className="row align-items-center">

          {/* Left */}
          <div className="col-md-6">

            <h1 className="fw-bold display-5">
              The ultimate <br /> resume builder
            </h1>

            <p className="text-muted mt-3">
              Build professional resumes in minutes. Create and download
              your resume easily.
            </p>

            <div className="d-flex gap-3 mt-4 flex-wrap">

              <button
                onClick={() => navigate("/templates")}
                className="btn btn-primary d-flex align-items-center gap-2 px-4 py-2"
              >
                <HiOutlineDocumentAdd size={20} />
                Create my resume
              </button>

              <button
                className="btn btn-outline-primary d-flex align-items-center gap-2 px-4 py-2"
              >
                <HiOutlineUpload size={20} />
                Upload my resume
              </button>

            </div>
          </div>

          {/* Right */}
          <div className="col-md-6 text-center mt-5 mt-md-0">

            <img
              src="/templates/preview1.png"
              alt=""
              className="img-fluid shadow rounded"
              style={{ maxWidth: "240px" }}
            />

          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;
