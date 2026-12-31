import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

interface PageHeaderProps {
    pageWidth: number;
}

export default class Home extends React.Component<PageHeaderProps> {
    render() {
        return (
            <div className="container">
                <h1 className={"row logo-font " + (this.props.pageWidth >= 800 ? "logo-font-lg" : "logo-font-mobile")}>
                    Emerald Psychological Services
                </h1>
                <div className="row ta-center jc-center mb-5 no-top-pad border-main no-pad" id="Intro">
                    <h1 className="col-sm-12 mb-5 fill-main">
                        Counseling &amp; Psychological Services
                    </h1>
                    <div className="col-sm-12 col-lg-8">
                        <img id="IntroImg" src="hands.jpg" alt="hands" className="contain">
                        </img>
                    </div>
                    <div className="col-sm-12 col-lg-4">
                        <p className="ta-center as-center mx-4">
                            Emerald Psychological Services offered mental health support, counseling, and psychological testing.
                            Our lead clinician brought over a decade of clinical experience with comprehensive care programs
                            and flexible scheduling.
                        </p>
                    </div>
                </div>
                <div className="row mb-5 jc-center" id="Mission">
                    <div className="col-10 jc-center">
                        <h1 className="ta-center">
                            Our Mission
                        </h1>
                        <p className="ta-center">
                            Emerald Psychological Services is dedicated to providing comprehensive mental health services. Our experienced
                            provider is able to offer psychological testing and therapeutic treatment services for each client. We
                            encourage the involvement of family and friends to promote support for our clients. EPS provides an
                            encouraging, supportive, and compassionate atmosphere to every client and all persons involved in their
                            treatment.
                        </p>
                    </div>
                </div>
                <div className="row border-main mb-5" id="Services">
                    <div className="col-sm-12">
                        <div className="col-sm-12 col-lg-7 text-pad-sm">
                            <h2 className="">
                                Our Services
                            </h2>
                            <p className="">
                                Emerald Psychological Services offers a variety of services to provide mental health support.
                                We specialize in behavioral therapy and cognitive behavioral therapy for anxiety, stress,
                                depression, addiction, PTSD, and more. Our mission is to provide the highest level of care to our patients
                                and help them live with better management of their mental health. We offer personalized attention and
                                connection with our patients and are available to provide an appointment quickly to best meet your needs.
                            </p>
                            <Link to="/services" className="self-link">
                                Learn More
                            </Link>
                        </div>
                        <div className="col-sm-12 col-lg-5">
                            <img className="contain" alt="stones" src="stone.jpg">
                            </img>
                        </div>
                    </div>
                </div>
                <div className="row jc-center" id="Caring">
                    <div className="col-10 ta-center jc-center">
                        <h2 className="">
                            Caring for Your Mental Health
                        </h2>
                        <p>
                            Your mental health and well-being are our priorities at Emerald Psychological Services. You can trust us to provide
                            realistic solutions and recommendations to improve your quality of life. Call us today to schedule a counseling
                            appointment.
                        </p>
                        <Link to="/contact" className="self-link">
                            Contact Us
                        </Link>
                    </div>
                </div>
            </div>
        );
    }
}
