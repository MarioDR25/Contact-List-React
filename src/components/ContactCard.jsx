import { Link } from "react-router-dom";

const ContactCard = ({ data, onDelete }) => {
    const { name, phone, email, address, id } = data
  return (
    <div className="d-flex flex-column gap-2 ">
      <div className="d-flex align-items-center gap-3 border p-3">
        <div
          className="d-flex align-items-center justify-content-center rounded-circle border flex-shrink-0  "style={{ width: '48px', height: '48px' }}>
          <img src="https://svgsilh.com/svg/1293388.svg" alt="" style={{  height: '35px' }}/>
        </div>

        <div className="flex-grow-1 d-flex flex-column">
          <h5 className=" mb-0 fw-medium">{name}</h5>
          <p className="small text-secondary  mb-0">
            <i className="fa-solid fa-location-dot me-1"></i> {address}</p>
          <p className="small text-secondary mb-0">
            <i className="fa-solid fa-phone-flip me-1"></i>{phone}</p>
          <p className="small text-secondary mb-0">
            <i className="fa-solid fa-envelope me-1"></i>{email}</p>
        </div>

        <div className="d-flex gap-5">
          <Link to={`/form/${id}`}>
          <i className="fa-solid fa-pen "></i>
          </Link>
          <i className="fa-solid fa-trash" role="button" onClick={() => onDelete(id)}></i>
        </div>
      </div>
    </div>
  );
};
export default ContactCard;
