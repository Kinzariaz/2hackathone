const TemplateOne = ({ data }) => {

  return (
    <div className="bg-white p-4 shadow">

      <h4 className="fw-bold">
        {data.personal?.name || "Your Name"}
      </h4>

      <p className="text-muted mb-2">
        {data.personal?.email}
      </p>

      <hr />

      <h6>Profile</h6>
      <p>{data.summary}</p>

    </div>
  );
};

export default TemplateOne;
