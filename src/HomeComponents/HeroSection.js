import React from "react";
import '../App.css';
import heroimage from '../images/heroImage.png';




export function HeroSection() {
    return (
        <div className="container-fluid d-lg-flex hero_div">
            <div className="container-fluid col-lg-6 me-5 heroDivleftSide">
                <p className="h1 heroH1 hero-left-comp">Navigating the digital landscape for success</p>
                <p className="hero-left-p hero-left-comp d-none d-lg-block">
                    Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.
                </p>
                <button type="button" className="btn btn-dark hero-left-btn hero-left-comp  d-none d-lg-block">
                    Book a consultation
                </button>

            </div>
            <img className="img-fluid heroImage col-lg-6 col-sm-8" src={heroimage}>
            </img>

            <p className="hero-left-p hero-left-comp d-lg-none d-sm-block">
                Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.
            </p>
            <button type="button" className="btn btn-dark hero-left-btn hero-left-comp d-lg-none d-sm-block col-12">
                Book a consultation
            </button>



        </div>
    )

}

