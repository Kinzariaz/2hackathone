import { useState } from "react";
import { useNavigate } from "react-router-dom";

const templates = [
  { id: "classic", name: "Classic", image: "/templates/t1.png", type: "simple" },
  { id: "professional", name: "Professional", image: "/templates/t2.png", type: "two" },
  { id: "ats", name: "Prime ATS", image: "/templates/t3.png", type: "ats" }
];

const TemplateSelect = () => {

  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();

  const list =
    filter === "all" ? templates : templates.filter(t => t.type === filter);

  return (
    <div style={{ background: "#f3f6fb", minHeight: "100vh" }}>
      <div className="container py-5">

        <h4 className="text-center text-primary mb-4">
          Please choose a template
        </h4>

        {/* filters */}
        <div className="d-flex justify-content-center gap-2 flex-wrap mb-4">

          <button onClick={() => setFilter("all")} className="btn btn-outline-primary btn-sm">
            All templates
          </button>

          <button onClick={() => setFilter("simple")} className="btn btn-outline-secondary btn-sm">
            Simple
          </button>

          <button onClick={() => setFilter("two")} className="btn btn-outline-secondary btn-sm">
            Two-column
          </button>

          <button onClick={() => setFilter("ats")} className="btn btn-outline-secondary btn-sm">
            ATS
          </button>

        </div>

        {/* grid */}
        <div className="row g-4">

          {list.map(t => (
            <div key={t.id} className="col-sm-6 col-md-4 col-lg-3">

              <div className="card h-100 shadow-sm">

                <img src={t.image} className="card-img-top" alt="" />

                <div className="card-body text-center">

                  <h6>{t.name}</h6>

                  <button
                    onClick={() => navigate(`/create?template=${t.id}`)}
                    className="btn btn-primary btn-sm mt-2"
                  >
                    Use this template
                  </button>

                </div>
              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
};

export default TemplateSelect;
