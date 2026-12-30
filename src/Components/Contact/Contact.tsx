import axios from 'axios';
import React from 'react';
import { Alert } from 'react-bootstrap';
import ReCAPTCHA from "react-google-recaptcha";
import "./Contact.css";

type ContactProps = {};
type ContactState = { name: string, email: string, phone: string, message: string, capReady: boolean, successAlert: boolean, errorAlert: boolean };

const SERVER_URL = (process.env.REACT_APP_API_URL || "").trim();
const DEMO_MODE = !SERVER_URL;
const RECAPTCHA_SITE_KEY = (process.env.REACT_APP_RECAPTCHA_SITE_KEY || "").trim();

export default class Contact extends React.Component<ContactProps, ContactState> {
    constructor(props: ContactProps) {
        super(props);
        this.state = {
            name: '',
            email: '',
            phone: '',
            message: '',
            capReady: !RECAPTCHA_SITE_KEY,
            successAlert: false,
            errorAlert: false,
        };
        this.handleSubmit = this.handleSubmit.bind(this);
    }

    async handleSubmit(event: { preventDefault: () => void; }) {
        event.preventDefault();
        if (DEMO_MODE) {
            return;
        }
        const data = {
            "name": this.state.name,
            "phone": this.state.phone,
            "email": this.state.email,
            "message": this.state.message
        };

        try {
            const response = await axios.post(
                SERVER_URL,
                data,
                { headers: { 'Content-Type': 'application/json' } }
            );

            if (response.status === 200) {
                this.setState({
                    successAlert: true,
                    errorAlert: false,
                });
            } else {
                this.setState({
                    errorAlert: true,
                    successAlert: false,
                });
            }
        } catch {
            this.setState({
                errorAlert: true,
                successAlert: false,
            });
        }

        setTimeout(() => {
            this.setState({
                successAlert: false,
                errorAlert: false,
            });
        }, 8000);
    }

    setReady = () => {
        this.setState({
            capReady: true
        });
    }

    setInvalid = () => {
        this.setState({
            capReady: false
        });
    }

    closeSuccessAlert = () => {
        this.setState({
            successAlert: false
        });
    }

    render() {
        return (
            <div className="container">
                <div className="row jc-center mb-5" id="Contact">
                    <h1 className="page-title mb-4">
                        Contact Us
                    </h1>
                    <div className="col-sm-12 col-md-9 border-main jc-center no-pad" >
                        <h3 className="fill-main md-pad">
                            Psychological Testing &amp; Counseling Inquiries
                        </h3>
                        <div className="lg-pad">
                            Emerald Psychological Services was committed to offering caring and
                            compassionate mental health services.
                            <br /><br />
                            Please contact your insurance company to determine your mental health benefits. If you have
                            questions regarding billing or coverage, please contact our office at (555) 010-0100.
                        </div>
                    </div>
                </div>
                <div className="row mb-5">
                    <div className="col-sm-12 col-lg-6 mb-5" id="ContactInfo">
                        <h3>Phone</h3>
                        <a className="fnt-plain" href="tel:555-010-0100">(555) 010-0100</a>
                        <h3>Fax</h3>
                        <a className="fnt-plain" href="tel:555-010-0101">(555) 010-0101</a>
                        <h3>Hours</h3>
                        <table className="fnt-plain">
                            <tbody>
                                <tr>
                                    <td>Monday</td>
                                    <td>10:00 AM-6:00 PM</td>
                                </tr>
                                <tr>
                                    <td>Tuesday</td>
                                    <td>10:00 AM-6:00 PM</td>
                                </tr>
                                <tr>
                                    <td>Wednesday</td>
                                    <td>10:00 AM-6:00 PM</td>
                                </tr>
                                <tr>
                                    <td>Thursday</td>
                                    <td>10:00 AM-6:00 PM</td>
                                </tr>
                                <tr>
                                    <td>Friday</td>
                                    <td>10:00 AM-6:00 PM</td>
                                </tr>
                                <tr>
                                    <td>Saturday</td>
                                    <td>Closed</td>
                                </tr>
                                <tr>
                                    <td>Sunday</td>
                                    <td>Closed</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <form className="col-sm-12 col-lg-6 form-cont" onSubmit={this.handleSubmit}>
                        <h3 className="col-12 ta-center">Contact Us Online</h3>
                        <div className="col-12 form-el">
                            <p className="ta-left">Name</p>
                        </div>
                        <div className="col-12 form-el mb-4">
                            <input className="col-12" value={this.state.name} onChange={(e) => this.setState({ name: e.target.value })}></input>
                        </div>
                        <div className="col-12">
                            <p className="col-6 form-el">
                                Email
                            </p>
                            <p className="col-6 form-el">
                                Phone
                            </p>
                        </div>
                        <div className="col-12 mb-4">
                            <div className="col-6 form-el">
                                <input className="col-12" value={this.state.email} onChange={(e) => this.setState({ email: e.target.value })} type="email">
                                </input>
                            </div>
                            <div className="col-6 form-el">
                                <input className="col-12" value={this.state.phone} onChange={(e) => this.setState({ phone: e.target.value })} type="tel">
                                </input>
                            </div>
                        </div>
                        <div className="col-12 form-el">
                            <p className="ta-left">Comments</p>
                        </div>
                        <div className="col-12 form-el">
                            <textarea className="col-12" value={this.state.message} onChange={(e) => this.setState({ message: e.target.value })}></textarea>
                        </div>
                        {!DEMO_MODE && RECAPTCHA_SITE_KEY ? (
                            <div className="captcha">
                                <ReCAPTCHA
                                    sitekey={RECAPTCHA_SITE_KEY}
                                    onChange={this.setReady}
                                    onExpired={this.setInvalid}
                                    onErrored={this.setInvalid}
                                />
                            </div>
                        ) : null}
                        {DEMO_MODE ? (
                            <Alert variant="info" className="mt-3">
                                Archived 2022 demo — contact form submissions are disabled.
                            </Alert>
                        ) : null}
                        <div className="col-12 form-btn">
                            <button
                                id="submitBtn"
                                type="submit"
                                value="submit"
                                disabled={DEMO_MODE || !this.state.capReady || !(this.state.phone.length > 0 || this.state.email.length > 0)}>
                                {DEMO_MODE ? "Archived Demo (Disabled)" :
                                    !this.state.capReady ? "Please Verify Above" :
                                        (this.state.phone.length > 0 || this.state.email.length > 0) ? "Submit Information" : "Please Enter Info"}
                            </button>
                        </div>
                        <Alert variant="success" hidden={!this.state.successAlert}>
                            Thank you, we will respond to your request soon.
                        </Alert>
                        <Alert variant="danger" hidden={!this.state.errorAlert}>
                            We apologize - an unexpected error occurred. Please try again later.
                        </Alert>
                    </form>
                </div>
            </div>
        );
    }
}
