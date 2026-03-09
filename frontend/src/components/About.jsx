import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi";

const About = () => {
  return (
    <>
      <section className="about" id="about">
        <div className="container">
          <div className="banner">
            <div className="top">
              <h1 className="heading">ABOUT US</h1>
              <p>The only thing we're serious about is food.</p>
            </div>
            <p className="mid">
              Welcome to our restaurant, where every meal is crafted with fresh ingredients, passion, and care. We believe that food is not just nourishment but an experience, a way to bring people together and create lasting memories. From classic favorites to modern culinary creations, our menu is designed to satisfy every taste and craving.

Our team of chefs and staff is dedicated to providing a warm, welcoming atmosphere and attentive service, ensuring that every visit is enjoyable and memorable. Whether you’re here for a quick bite, a family gathering, or a special celebration, we aim to make your dining experience delightful, flavorful, and unforgettable.
            </p>
            <Link to={"/"}>
              Explore Menu{" "}
              <span>
                <HiOutlineArrowRight />
              </span>
            </Link>
          </div>
          <div className="banner">
            <img src="about.png" alt="about" />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
