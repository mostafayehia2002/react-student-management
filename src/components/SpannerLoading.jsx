import { RotatingLines } from "react-loader-spinner";
function SpannerLoading() {
  return (
    <div
      className="spanner-wrapper"
      style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}
    >
      <RotatingLines width="50" strokeColor="blue" />
    </div>
  );
}
export default SpannerLoading;
