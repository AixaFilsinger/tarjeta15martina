import { Carousel } from "react-bootstrap";
import foto1 from "../assets/cuatro.jpeg"
import foto2 from "../assets/tres.jpeg"
import foto3 from "../assets/seis.jpg"

const Carrusel = () => {
  return (
    <div className="carrusel-container my-5">
      <Carousel fade interval={3000}>
        <Carousel.Item>
          <img
            className="d-block w-100 rounded-3 shadow"
            src={foto1}
            alt="Foto 1"
          />
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100 rounded-3 shadow"
            src={foto2}
            alt="Foto 2"
          />
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100 rounded-3 shadow"
            src={foto3}
            alt="Foto 3"
          />
        </Carousel.Item>
      </Carousel>
    </div>
  );
};

export default Carrusel;
