import { Link } from "react-router-dom";
function StudentCard(props) {
  return (
    <div className="col-md-6 mb-4 ">
      <div className="card border-0 shadow rounded-4">
        <div className="card-body p-4">
          <h4 className="text-primary fw-bold">{props.name}</h4>
          <p>
            <strong>Age:</strong> {props.age}
          </p>
          <p>
            <strong>Major:</strong> {props.major}
          </p>
          <p>
            <strong>Level:</strong> {props.level}
          </p>
          <div className="mt-3">
            <button className="btn btn-danger me-2">
              <span
                className="bi bi-trash"
                onClick={() => props.onDelete(props.id)}
              >
                Delete
              </span>
            </button>
            <Link className="btn btn-warning" to={`edit/${props.id}`}>
              <span className="bi bi-pencil">Edit</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentCard;
