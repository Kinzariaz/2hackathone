import TemplateOne from "./TemplateOne";

const LivePreview = ({ data }) => {
  return (
    <div className="p-4">
      <TemplateOne data={data} />
    </div>
  );
};

export default LivePreview;
