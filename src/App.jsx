import "./App.css";
import { useState } from "react";
import logo from "@images/logo.png";
import inter from "@images/intersect.png";
import hot from "@images/hot.png";
import burger from "@images/burger.png";
import sandwich from "@images/sandwich.png";
import iceCream from "@images/ice cream.png";
import juice from "@images/juce.png";
import vegetable from "@images/vegetable.png";
import fattoush from "@images/fattoush.png";
import egg from "@images/egg.png";
import chef from "@images/chef.png";
import akk1 from "@images/akk1.png";
import akk2 from "@images/akk2.png";
import akk3 from "@images/akk3.png";
import salad from "@images/salad.png";
import divelery from "@images/divelery.png";
import cart from "@images/cart.png";
import gift from "@images/gift.png";

function App() {
  const [state, setState] = useState(false);
  // const [leke, deeth] = useState(false);

  const favorite = [
    {
      img: burger,
      name: "Main Dish",
      amount: "(86 dishes)",
    },
    {
      img: sandwich,
      name: "Break Fast",
      amount: "(12 break fast)",
    },
    {
      img: iceCream,
      name: "Dessert",
      amount: "(48 dessert)",
    },
    {
      img: juice,
      name: "Browse All",
      amount: "(255 Items)",
    },
  ];

  let dishes = [
    {
      like: false,
      dish: fattoush,
      dishName: "Fattoush salad",
      desc: "Description of the item",
      price: "24.00",
      stars: 4.9,
    },
    {
      like: false,
      dish: vegetable,
      dishName: "Vegetable salad",
      desc: "Description of the item",
      price: "26.00",
      stars: 4.6,
    },
    {
      like: false,
      dish: egg,
      dishName: "Egg vegi salad",
      desc: "Description of the item",
      price: "23.00",
      stars: 4.5,
    },
  ];

  const handleChange = (e) => {
    const target = document.querySelector(e.target.value);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header>
        <nav id="home">
          <img src={logo} alt="" />
          <ul>
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <select onChange={handleChange}>
                <option value="#menu">Menu</option>
                <option value="#favorites">Favorites</option>
                <option value="#dishes">Dishes</option>
                <option value="#testimonials">Testimonials</option>
              </select>
            </li>
            <li>
              <select onChange={handleChange}>
                <option value="#services">Services</option>
                <option value="#services">Delivery</option>
              </select>
            </li>
            <li>
              <a href="#">Offers</a>
            </li>
          </ul>
          <form>
            <div id="inp">
              <input
                className={`${state ? "show" : "hide"}`}
                placeholder="Search..."
                type="text"
                name=""
                id="input"
              />
              <i
                onClick={() => setState(!state)}
                style={{ cursor: "pointer" }}
                class="fa-solid fa-magnifying-glass"
              ></i>
            </div>
            <button className="btn">
              <i class="tel fa-solid fa-phone-volume"></i>
              <i class="tel-hover fa-solid fa-phone-volume fa-shake"></i>{" "}
              Contact
            </button>
          </form>
        </nav>
        <nav id="about" style={{ marginBottom: "255px" }} className="text">
          <div className="text-left">
            <h1>
              Dive into Delights Of Delectable <span>Food</span>
            </h1>
            <p>
              Where Each Plate Weaves a Story of Culinary Mastery and Passionate
              Craftsmanship
            </p>
            <form>
              <button>Order Now</button>
              <a target="_blank" href="https://youtu.be/n-NQ7-CExeE">
                Watch Video
              </a>

              <a target="_blank" href="https://youtu.be/n-NQ7-CExeE">
                <div className="play">
                  <i class="fa-solid fa-play"></i>
                </div>
              </a>
            </form>
          </div>
          <div className="text-right">
            <div className="round-back">
              <img src={inter} alt="" />
              <img id="messeng-hot" src={hot} alt="" />
            </div>
          </div>
        </nav>
      </header>
      <main>
        <section id="favorites" className="favorites-sect">
          <a href="favorites">Customer Favorites</a>
          <h3>Popular Categories</h3>
          <div className="cards">
            {favorite.map((food) => (
              <div className="card" data-aos="zoom-in">
                <div className="img-bg">
                  <img src={food.img} alt={food.name} />
                </div>
                <h4>{food.name}</h4>
                <p>{food.amount}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="special-sect" id="dishes">
          <a href="#">Special Dishes</a>
          <div className="control">
            <h3>Standout Dishes From Our Menu</h3>
            <div className="btns">
              <button className="right-control">
                <i class="fa-solid fa-chevron-left"></i>
              </button>
              <button className="left-control">
                <i class="fa-solid fa-chevron-right"></i>
              </button>
            </div>
          </div>
          <div className="dishes">
            {dishes.map((special) => (
              <div className="dish" data-aos="zoom-in">
                <span id="hearth">
                  <input type="checkbox" name="" id="" />
                </span>
                <img src={special.dish} alt="" />
                <h4>{special.dishName}</h4>
                <p>{special.desc}</p>
                <span className="price-star">
                  <p>
                    <span>$</span>
                    {special.price}
                  </p>
                  <p>
                    <i class="fa-solid fa-star"></i>
                    {special.stars}
                  </p>
                </span>
              </div>
            ))}
          </div>
        </section>
        <section className="testimonials" id="testimonials">
          <div className="testimonials-left">
            <div className="chef-bg"></div>
            <span className="smile1">😋</span>
            <img className="chef" src={chef} alt="" />
            <span className="smile2">🍕</span>
          </div>
          <div className="testimonials-right">
            <a href="#">Testimonials</a>
            <h3>What Our Customers Say About Us</h3>
            <p className="pp">
              “I had the pleasure of dining at Foodi last night, and I'm still
              raving about the experience! The attention to detail in
              presentation and service was impeccable”
            </p>
            <div className="akkount">
              <div className="akk">
                <img src={akk1} alt="" />
                <img src={akk2} alt="" />
                <img src={akk3} alt="" />
              </div>
              <span className="a">
                <h4>Customer Feedback</h4>
                <span className="star">
                  <i className="fa fa-star"></i>
                  4.9
                  <p className="p">(18.6k Reviews)</p>
                </span>
              </span>
            </div>
            <div className="mess">
              <span>Our Best Chef 😁</span>
            </div>
          </div>
        </section>
        <section className="services" id="services">
          <div className="service-text">
            <a href="#">Our Story & Services</a>
            <h3>Our Culinary Journey And Services</h3>
            <p>
              Rooted in passion, we curate unforgettable dining experiences and
              offer exceptional services, blending culinary artistry with warm
              hospitality.
            </p>
            <button>Explore</button>
          </div>
          <div className="service-cards">
            <div className="service-card">
              <img src={salad} alt="" />
              <h4>Catering</h4>
              <p>Delight your guests with our flavors and presentation</p>
            </div>
            <div className="service-card">
              <img src={divelery} alt="" />
              <h4>Fast delivery</h4>
              <p>We deliver your order promptly to your door</p>
            </div>
            <div className="service-card">
              <img src={cart} alt="" />
              <h4>Online Ordering</h4>
              <p>Explore menu & order with ease using our Online Ordering </p>
            </div>
            <div className="service-card">
              <img src={gift} alt="" />
              <h4>Gift Cards</h4>
              <p>Give the gift of exceptional dining with Foodi Gift Cards</p>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="foot-top">
          <div className="u1">
            <img src={logo} alt="" />
            <p>Savor the artistry where every dish is a culinary masterpiece</p>
          </div>
          <div className="u2" onChange={handleChange}>
            <h4>Useful links</h4>
            <a href="#about">About us</a>
            <a target="_blank" href="https://www.afisha.uz/ru/calendar">
              Events
            </a>
            <a target="_blank" href="https://uz.wikipedia.org/wiki/Blog">
              Blogs
            </a>
            <a
              target="_blank"
              href="https://ru.wikipedia.org/wiki/%D0%A7%D0%B0%D1%81%D1%82%D0%BE_%D0%B7%D0%B0%D0%B4%D0%B0%D0%B2%D0%B0%D0%B5%D0%BC%D1%8B%D0%B5_%D0%B2%D0%BE%D0%BF%D1%80%D0%BE%D1%81%D1%8B"
            >
              FAQ
            </a>
          </div>
          <div onChange={handleChange} className="u3">
            <h4>Main Menu</h4>
            <a href="#home">Home</a>
            <a
              target="_blank"
              href="https://lab.marsit.uz/media/term_and_conditions/Offerta%20v1.3/MarsITSchool_oferta_v1.3.pdf"
            >
              Offers
            </a>
            <a target="_blank" href="#favorites">
              Menus
            </a>
            <a
              target="_blank"
              href="https://ru.trip.com/?Allianceid=3983586&SID=24045032&trip_sub1=guo&trip_sub3=D5163146&gad_source=1&gad_campaignid=22974866575&gbraid=0AAAABBSBfAM0MATslgn4ieT0f2Mgf2gi4&gclid=CjwKCAjwuePGBhBZEiwAIGCVS_DadKE8JMbTuMhFWHx2hmMjShVjbYqubmELOpY8wtSiQxPIckUboBoCy3cQAvD_BwE&locale=ru-ru"
            >
              Reservation
            </a>
          </div>
          <div onChange={handleChange} className="u4">
            <h4>Contact Us</h4>
            <a target="_blank" href="https://mail.google.com/mail/u/0/#inbox">
              foodialfuruq@gmail.com
            </a>
            <a href="tel:+998999559737">+998(99)955-97-37</a>
            <a href="https://www.instagram.com/">Social media</a>
          </div>
        </div>
        <div className="foot-bottom">
          <div className="icons">
            <i class="fa-brands fa-facebook-f"></i>
            <i class="fa-brands fa-instagram"></i>
            <i class="fa-brands fa-twitter"></i>
            <i class="fa-brands fa-youtube"></i>
          </div>
          <p>Copyright 2023 Dscode | All rights reserved</p>
        </div>
      </footer>
    </>
  );
}

export default App;
