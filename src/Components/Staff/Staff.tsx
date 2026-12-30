import React from 'react';
import "./Staff.css";

export default class Staff extends React.Component<{}> {
    render() {
        return (
            <div className="container">
                <div className="row jc-center" id="Staff">
                    <h1 className="page-title mb-4">
                        Our Staff
                    </h1>
                    <div className="col-sm-12 col-md-8 border-main jc-center no-pad" >
                        <h3 className="fill-main md-pad">
                            Lead Clinician, Ph.D.
                        </h3>
                        <div className="lg-pad">
                            &emsp; Our lead clinician is a licensed clinical psychologist with a doctorate in clinical psychology
                            and over a decade of experience in residential and outpatient care.
                            <br /><br />
                            &emsp; Clinical focus areas include a broad range of mental health concerns, working with veterans,
                            supporting individuals recovering from brain injuries, and psychological testing to assist with
                            diagnosis and treatment planning.
                            <br /><br />
                            &emsp; Treatment primarily draws on behavioral therapy and cognitive behavioral therapy (CBT),
                            working closely with clients and incorporating regular feedback on progress and techniques.
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}
