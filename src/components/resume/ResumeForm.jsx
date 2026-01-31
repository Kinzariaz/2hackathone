const ResumeForm = ({ data, setData }) => {

  return (
    <div className="p-4">

      <h5 className="mb-3">Personal Information</h5>

      <input
        className="form-control mb-2"
        placeholder="Full name"
        onChange={e =>
          setData({
            ...data,
            personal: { ...data.personal, name: e.target.value }
          })
        }
      />

      <input
        className="form-control mb-2"
        placeholder="Email"
        onChange={e =>
          setData({
            ...data,
            personal: { ...data.personal, email: e.target.value }
          })
        }
      />

      <textarea
        className="form-control mb-2"
        placeholder="Profile summary"
        onChange={e =>
          setData({ ...data, summary: e.target.value })
        }
      />

    </div>
  );
};

export default ResumeForm;
