import { Link } from "react-router-dom";
import { dateFormatter } from "../utils.js";

function ItemCard({ item }) {
  if (!item) return null;

  return (
    <div className="card">
      <img
        src={item.imageName}
        className="card-img-top"
        style={{ height: "175px", objectFit: "cover" }}
        alt={item.title}
      />

      <div className="card-body">
        <h4 className="card-title">{item.title}</h4>
        <p>{dateFormatter(item.date)}</p>

        <Link to={`/item/${item._id}`} className="btn btn-sm btn-primary">
          Details
        </Link>
      </div>
    </div>
  );
}

export default ItemCard;