import { useState, useSyncExternalStore } from "react";
import "./carousel.css";
import "./itemsList.css";
import "./modal.css";
import { flushSync } from "react-dom";

const carouselItems = [
  {
    id: 1,
    photo:
      "https://images.pexels.com/photos/432059/pexels-photo-432059.jpeg?cs=srgb&dl=pexels-rfera-432059.jpg&fm=jpg",
    des: "The Modern Gentleman",
    desFor:
      "A monochrome portrait of a stylish man in sunglasses and dark attire,dramatic pose.",
  },
  {
    id: 2,
    photo:
      "https://media.istockphoto.com/id/2162749060/photo/bearded-man-removing-jacket-while-standing-at-home.jpg?s=612x612&w=0&k=20&c=Fbn8KL2sa7NPiTYxKVuj14iHkXv10bCzccbFJbNx7mk=",
    des: "Casual Confidence Indoors",
    desFor:
      "A bearded man adjusts his jacket in a warmly lit room, blending relaxed style with poised elegance.",
  },
  {
    id: 3,
    photo:
      "https://media.istockphoto.com/id/1024934646/photo/charming-man.webp?a=1&b=1&s=612x612&w=0&k=20&c=1qaVtcCH_-psimURzraJ3UFWroDkUiOx3Rc2BePqyHw=",
    des: "Third slide label",
    desFor: "Some representative placeholder content for the first slide.",
  },
];

const iteamsList = [
  {
    id: 1,
    link: "https://flone.jamstacktemplates.dev/assets/img/product/accessories/10.jpg",
    item: "Black Shoe",
    description:
      "Step into effortless style with the Nike Black Shoe, designed for those who demand both performance and fashion. Crafted with premium materials, this versatile sneaker delivers all-day comfort while keeping your look sharp and modern.",
    price: 900,
  },
  {
    id: 2,
    link: "https://flone.jamstacktemplates.dev/assets/img/product/accessories/4.jpg",
    item: "Cotton bag",
    description:
      "Carry your essentials with ease and sustainability using this premium cotton bag. Designed for everyday use, it combines durability, comfort, and a timeless look that fits any lifestyle.",
    price: 500,
  },
  {
    id: 3,
    link: "https://flone.jamstacktemplates.dev/assets/img/product/accessories/2.jpg",
    item: "Lather bag",
    description:
      "Elevate your style with this premium leather bag, crafted for those who value sophistication and durability. Designed with meticulous attention to detail, it’s the perfect blend of fashion and function.",
    price: 800,
  },
  {
    id: 4,
    link: "https://flone.jamstacktemplates.dev/assets/img/product/accessories/5.jpg",
    item: "Makup Essentials",
    description:
      "Unleash your inner glow with this Makeup Essentials set, carefully curated to give you flawless looks for any occasion. Whether it’s a casual day out or a glamorous evening, this kit has everything you need to shine.",
    price: 600,
  },
  {
    id: 5,
    link: "https://flone.jamstacktemplates.dev/assets/img/product/accessories/6.jpg",
    item: "Belt",
    description:
      "Complete your look with this premium belt, designed to blend durability with timeless fashion. Whether paired with formal wear or casual outfits, it’s the perfect accessory to elevate your style.",
    price: 400,
  },
  {
    id: 6,
    link: "https://flone.jamstacktemplates.dev/assets/img/product/accessories/12.jpg",
    item: "Hat",
    description:
      "Top off your look with this versatile hat, designed to bring both style and practicality to your everyday wear. Whether you’re shielding yourself from the sun or adding a fashionable touch to your outfit, this hat is the perfect accessory.",
    price: 300,
  },
  {
    id: 7,
    link: "https://flone.jamstacktemplates.dev/assets/img/product/accessories/3.jpg",
    item: "Watch",
    description:
      "Elevate your everyday look with this classic men’s watch, designed for those who value both sophistication and functionality. Crafted with premium materials and modern detailing, it’s the perfect accessory for work, leisure, or special occasions.",
    price: 1000,
  },
  {
    id: 8,
    link: "https://flone.jamstacktemplates.dev/assets/img/product/accessories/7.jpg",
    item: "White sneaker",
    description:
      "Step into effortless fashion with these classic white sneakers, designed to keep you looking sharp while feeling comfortable all day. Minimalist yet versatile, they’re the perfect pair for any occasion.",
    price: 1200,
  },
];
const footerDetails = [
  {
    id: 1,
    title: "ABOUT US",
    one: "About us",
    two: "Store location",
    three: "Contact",
    four: "Orders tracking",
  },
  {
    id: 2,
    title: "USEFUL LINKS",
    one: "Returs",
    two: "Support pocily",
    three: "Size guide",
    four: "FAQs",
  },
  {
    id: 3,
    title: "FOLLOW US",
    one: "Facebook",
    two: "Twitter",
    three: "instagram",
    four: "Youtube",
  },
  {
    id: 4,
    title: "SUBSCRIBE",
    one: "Special offers",
    two: "Get E-mail updates",
    three: "Enter your mail",
    four: "SUBSCRIBE NOW",
  },
  {
    id: 5,
    title: "CONTACT US",
    one: "phone",
    two: "WhatsApp",
    three: "E-mail",
    four: "Instagram",
  },
];
export default function App() {
  const [addedItem, setAddedItem] = useState([]);
  const [rating, setRating] = useState(0);
  const [tempRating, setTempRating] = useState(0);
  const [HeartColor, setHeartColor] = useState("none");

  function handleHeartColor(itemName) {
    const likedItems = {
      item: itemName,
    };
    console.log(likedItems);
    setHeartColor((prev) => (prev === "red" ? "none" : "red"));
  }

  function handleAddClick({ itemImage, itemId, itemName, itemPrice }) {
    const cartItems = {
      id: itemId,
      link: itemImage,
      item: itemName,
      price: itemPrice,
      quantity: 1,
    };

    setAddedItem((pervious) => [...pervious, cartItems]);

    console.log(addedItem);
  }

  function handleRemoveItemsFormCart({ id }) {
    setAddedItem((pervious) => pervious.filter((item) => item.id !== id));
  }

  function handleIncQnty(id) {
    setAddedItem((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }
  function handleDesQnty(id) {
    setAddedItem((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  }

  return (
    <div>
      <Header>
        <nav className="navbar navbar-expand-lg bg-body-tertiary p-3">
          <div className="container-fluid">
            <Logo />
            <CollapseBtn />
            <NavELements />
          </div>
          <div className="mx-auto p-2 w-100">
            <form className="d-flex " role="search">
              <Search />
              <OffCanvasShopIcon addedItem={addedItem} />
            </form>
          </div>
        </nav>
      </Header>
      <Carousel>
        {carouselItems.map((item, index) => (
          <CarouselItemsDetalis
            itemId={item.id}
            itemPhoto={item.photo}
            itemDes={item.des}
            itemDesFor={item.desFor}
            key={item.id}
            isActive={index === 0}
          />
        ))}
      </Carousel>
      <IteamsList>
        {iteamsList.map((item) => (
          <Item
            itemImage={item.link}
            itemId={item.id}
            itemName={item.item}
            itemPrice={item.price}
            itemDes={item.description}
            onHandleAddClick={handleAddClick}
            key={item.id}
          >
            <LikeSymbol
              HeartColor={HeartColor}
              handleHeartColor={handleHeartColor}
              itemName={item.item}
            />
          </Item>
        ))}
      </IteamsList>
      <OffCanvas>
        {addedItem.map((item) => (
          <OffCanvasItems
            item={item.item}
            link={item.link}
            price={item.price}
            id={item.id}
            quantity={item.quantity}
            onHandleRemoveItemsFormCart={handleRemoveItemsFormCart}
            onHandleIncQty={handleIncQnty}
            onHandleDesQty={handleDesQnty}
            key={item.id}
          />
        ))}
        <TotalAmount addedItem={addedItem} />
      </OffCanvas>
      <StarContainer rating={rating} tempRating={tempRating}>
        {Array.from({ length: 5 }, (_, i) => (
          <span>
            <Star
              setRating={setRating}
              i={i}
              full={tempRating ? tempRating >= i + 1 : rating >= i + 1}
              setTempRating={setTempRating}
            />
          </span>
        ))}
      </StarContainer>
      <Footer>
        {footerDetails.map((item) => (
          <FooterDetails
            title={item.title}
            one={item.one}
            two={item.two}
            three={item.three}
            four={item.four}
            key={item.id}
          />
        ))}
      </Footer>
    </div>
  );
}

function Header({ children }) {
  return <div className="position-fixed w-100 z-1">{children}</div>;
}

function Logo() {
  return (
    <a className="navbar-brand d-flex" href="#">
      <h3 className="fst-italic me-2">SHOP </h3>
      <span>👜</span>
    </a>
  );
}
function NavELements() {
  return (
    <div
      className="collapse navbar-collapse justify-content-center"
      id="navbarNavDropdown"
    >
      <ul className="navbar-nav ">
        <li className="nav-item">
          <a
            className="nav-link active fs-5 me-3"
            aria-current="page"
            href="#home"
          >
            Home
          </a>
        </li>
        <li className="nav-item">
          <a className="nav-link fs-5 me-3" href="#best-sellers">
            Best Sellers
          </a>
        </li>
        <li className="nav-item">
          <a className="nav-link fs-5 me-3" href="#">
            Pricing
          </a>
        </li>
      </ul>
    </div>
  );
}
function CollapseBtn() {
  return (
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNavDropdown"
      aria-controls="navbarNavDropdown"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>
  );
}
function Search() {
  return (
    <>
      <input
        className="form-control me-2 w-50"
        type="search"
        placeholder="Search"
        aria-label="Search"
      />
      <button className="btn btn-outline-success" type="submit">
        Search
      </button>
    </>
  );
}
function OffCanvasShopIcon({ addedItem }) {
  return (
    <button
      type="button"
      class="btn btn-light position-relative ms-3 "
      data-bs-toggle="offcanvas"
      data-bs-target="#offcanvasWithBothOptions"
      aria-controls="offcanvasWithBothOptions"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-shopping-cart-icon lucide-shopping-cart"
      >
        <circle cx="8" cy="21" r="1" />
        <circle cx="19" cy="21" r="1" />
        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
      </svg>

      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
        {addedItem.length}
        <span className="visually-hidden">unread messages</span>
      </span>
    </button>
  );
}

function Carousel({ children }) {
  return (
    <div className="d-flex justify-content-center pt-5" id="home">
      <div id="carouselExampleCaptions" className="carousel slide w-75 ">
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          ></button>
        </div>
        <div className="carousel-inner">{children}</div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
}

function CarouselItemsDetalis({ itemPhoto, itemDes, itemDesFor, isActive }) {
  return (
    <div className="d-flex justify-content-between">
      <div className={`carousel-item ${isActive ? "active" : " "}`}>
        <img className="carouselImage" src={itemPhoto} alt={itemDes} />
        <div className="carousel-caption d-none d-md-block">
          <h5>{itemDes}</h5>
          <p>{itemDesFor}</p>
        </div>
      </div>
    </div>
  );
}

function IteamsList({ children }) {
  return (
    <>
      <h2
        className="d-flex justify-content-center mt-5 mb-0 fst-italic"
        id="best-sellers"
      >
        Best Sellers🚀
      </h2>
      <div className="iteamsList  m-5 ">{children}</div>
    </>
  );
}

function Item({
  itemImage,
  itemId,
  itemName,
  itemPrice,
  itemDes,
  onHandleAddClick,
  children,
}) {
  const [selecteditems, setSelectedItems] = useState(null);

  return (
    <div className="item">
      <div className="container text-center">
        <div className="row g-2">
          <div className="col-lg-6 col-md-6 col-sm-3">
            <img className="image" src={itemImage} alt={itemId.id} />
            <div className="itemDetalis p-2">
              <div className="d-flex justify-content-between">
                <p className="fw-bold mb-1">{itemName}</p>

                {children}
              </div>
              <div className="d-flex justify-content-between price mt-1 mb-3">
                <p>Rs {itemPrice}</p>

                <button
                  type="button"
                  className="btn btn-dark me-1"
                  style={{ fontSize: "13px", padding: "9px" }}
                  data-bs-toggle="modal"
                  data-bs-target={`#modal-${itemId}`}
                  onClick={() =>
                    setSelectedItems({
                      itemImage,
                      itemName,
                      itemPrice,
                      itemDes,
                    })
                  }
                >
                  Buy
                </button>
                {/* modal */}
                <Modal
                  itemId={itemId}
                  itemImage={itemImage}
                  itemName={itemName}
                  itemPrice={itemPrice}
                  itemDes={itemDes}
                  selecteditems={selecteditems}
                  onHandleAddClick={onHandleAddClick}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LikeSymbol({ HeartColor, handleHeartColor, itemName }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill={HeartColor}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      color={HeartColor}
      className="lucide lucide-heart-icon lucide-heart"
      onClick={() => handleHeartColor({ itemName })}
    >
      git
      <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
    </svg>
  );
}

function Modal({
  itemId,
  itemImage,
  itemName,
  itemPrice,
  itemDes,
  selecteditems,
  onHandleAddClick,
}) {
  return (
    <div
      className="modal fade"
      id={`modal-${itemId}`}
      data-bs-backdrop="static"
      data-bs-keyboard="false"
      tabIndex="-1"
      aria-labelledby="staticBackdropLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h1 className="modal-title fs-5" id="staticBackdropLabel">
              Add to cart
            </h1>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div className="row modal-body d-flex justify-content-between m-3">
            {selecteditems && (
              <>
                <ModalOpenItemImage selecteditems={selecteditems} />
                <ModalOpenItemDetails
                  selecteditems={selecteditems}
                  onHandleAddClick={onHandleAddClick}
                  itemImage={itemImage}
                  itemId={itemId}
                  itemName={itemName}
                  itemPrice={itemPrice}
                  itemDes={itemDes}
                />
              </>
            )}
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ModalOpenItemImage({ selecteditems }) {
  return (
    <div className="col-lg-4 col-md-12">
      <img
        className=" rounded-4 cart-image"
        src={selecteditems.itemImage}
        alt={selecteditems.itemName}
        style={{ width: "200px" }}
      />
    </div>
  );
}

function ModalOpenItemDetails({
  selecteditems,
  onHandleAddClick,
  itemImage,
  itemId,
  itemName,
  itemPrice,
  itemDes,
}) {
  return (
    <div className="col-lg-8 col-md-12 mt-5 ps-5 ">
      <p className="fw-bold fs-4 text-start">
        {selecteditems.itemName.toUpperCase()}
      </p>
      <p className="text-start">{selecteditems.itemDes}</p>
      <p className="text-start fw-bold fs-5 mb-0">
        Rs {selecteditems.itemPrice}
      </p>
      <button
        className="btn btn-dark w-50"
        data-bs-dismiss="modal"
        onClick={() =>
          onHandleAddClick({
            itemImage,
            itemId,
            itemName,
            itemPrice,
            itemDes,
          })
        }
      >
        Add to cart
      </button>
    </div>
  );
}

function OffCanvas({ children }) {
  return (
    <div>
      <div
        className="offcanvas offcanvas-end"
        data-bs-scroll="true"
        tabindex="-1"
        id="offcanvasWithBothOptions"
        aria-labelledby="offcanvasWithBothOptionsLabel"
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="offcanvasWithBothOptionsLabel">
            CART 🛒
          </h5>
          <button
            type="button"
            class="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">{children}</div>
      </div>
    </div>
  );
}

function OffCanvasItems({
  item,
  link,
  price,
  id,
  quantity,
  onHandleRemoveItemsFormCart,

  onHandleIncQty,
  onHandleDesQty,
}) {
  return (
    <div>
      <div className="d-flex m-1 mb-3 shadow">
        <img className="w-25 rounded m-2" src={link} alt={item} />
        <div className="ms-3">
          <p className="fw-bold mt-3 mb-0">{item}</p>
          <p className="mb-0">Quantity : {quantity}</p>
          <p className="mb-0">Rs: {quantity * price}</p>

          <button
            className="btn btn-dark mt-1 me-1 mb-2"
            onClick={() => onHandleDesQty(id)}
          >
            -
          </button>
          <button
            className="btn btn-dark mt-1 mb-2"
            onClick={() => onHandleIncQty(id)}
          >
            +
          </button>
        </div>

        <div>
          <button
            className="btn ms-5"
            onClick={() => onHandleRemoveItemsFormCart({ id })}
          >
            ❌
          </button>
        </div>
      </div>
    </div>
  );
}

function TotalAmount({ addedItem }) {
  const total = addedItem.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  return (
    <div className="ms-3 d-flex justify-content-end me-3 mt-4">
      <h5>Total : {total}</h5>
    </div>
  );
}

function StarContainer({
  rating,
  tempRating,

  children,
}) {
  return (
    <>
      <div className="d-flex justify-content-center">
        <p className="fw-semibold">
          Rate Website{" "}
          <span className="fs-5">
            {rating >= 5
              ? "😍"
              : rating >= 4
                ? "🙁"
                : rating >= 3
                  ? "😓"
                  : rating >= 2
                    ? "😵"
                    : "😩"}
          </span>
        </p>
      </div>
      <div className="mb-2 d-flex justify-content-center mb-3">
        <div className="d-flex gap-4">
          {children}
          <p className="fw-semibold fs-5 ">{tempRating || rating || ""}</p>
        </div>
      </div>
    </>
  );
}

function Star({ setRating, full, i, setTempRating }) {
  return (
    <>
      {full ? (
        <ion-icon
          name="star"
          onClick={() => setRating(i + 1)}
          onMouseEnter={() => setTempRating(i + 1)}
          onMouseLeave={() => setTempRating(0)}
          style={{ fontSize: "25px", color: "#FFD700", cursor: "pointer" }}
        ></ion-icon>
      ) : (
        <ion-icon
          name="star-outline"
          onClick={() => setRating(i + 1)}
          onMouseEnter={() => setTempRating(i + 1)}
          onMouseLeave={() => setTempRating(0)}
          style={{ fontSize: "25px", color: "#FFD700", cursor: "pointer" }}
        ></ion-icon>
      )}
    </>
  );
}

function Footer({ children }) {
  return (
    <div className="container-fluid bg-light  ">
      <div className="row g-2">
        <div className="col-lg-2 col-md-4 col-sm-6 mt-3 mb-3">
          <div className="p-3">
            <h3>Shop 👜</h3>
            <p>@ 2026 shop</p>
            <p>All Rights Reserved</p>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}

function FooterDetails({ title, one, two, three, four }) {
  return (
    <div className="col-lg-2 col-md-4 col-sm-6 mt-3 mb-3">
      <div className="p-3">
        <h6>{title}</h6>
        <a href="#" className="text-dark text-decoration-none m-1">
          {one}
        </a>{" "}
        <br />
        <a href="#" className="text-dark text-decoration-none m-1">
          {two}
        </a>{" "}
        <br />
        <a href="#" className="text-dark text-decoration-none m-1">
          {three}
        </a>{" "}
        <br />
        <a href="#" className="text-dark text-decoration-none m-1">
          {four}
        </a>
      </div>
    </div>
  );
}
