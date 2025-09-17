import React from 'react'
import "./AboutPage.css"
import img2 from "../Assets/img2.jpg"
import img3 from "../Assets/img3.jpg"
import img4 from "../Assets/img4.jpg"



const AboutPage = () => {
  return (
    <div>
      <div className="aboutContainer">
        <img className='img1' src={img2} alt="img2" />
        <img className='img3' src={img2} alt="img2" />
        <img className='img2' src={img3} alt="img3" />
      </div>
      <div className="aboutContainer">
        <img className='img4' src={img3} alt="img2" />
        <img className='img6' src={img3} alt="img2" />
        <img className='img5' src={img2} alt="img3" />
      </div>




      <div class="aboutContent">
        <div class="aboutImage">
          <img src={img4} alt="img4" />
        </div>

        <div class="para">
          <h1>About Our Website</h1>
          <p>
            We are dedicated to creating simple and smart web experiences.
            Our goal is to provide users with meaningful, modern, and
            user-friendly designs that help them connect easily.
          </p>
        </div>
      </div>
      <div class="aboutContent1">
        <div class="aboutImage1">
          <img src={img4} alt="img4" />
        </div>

        <div class="para1">
          <h1>About Our Website</h1>
          <p>
            We are dedicated to creating simple and smart web experiences.
            Our goal is to provide users with meaningful, modern, and
            user-friendly designs that help them connect easily.
          </p>
        </div>
      </div>
    </div>
  )
}

export default AboutPage