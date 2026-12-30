import React from 'react';

export default class Services extends React.Component<{}> {
    render() {
        return (
            <div className="container">
                <div className="row jc-center mb-4" id="Services">
                    <h1 className="page-title mb-4">
                        Services
                    </h1>
                    <div className="col-sm-12 col-md-11 border-main jc-center no-pad" >
                        <h3 className="fill-main md-pad">
                            Trusted Mental Health Services
                        </h3>
                        <div className="lg-pad">
                            Emerald Psychological Services provides mental health support and psychological evaluation.
                            Our licensed provider helps make your behavioral health a priority with experience, compassion,
                            and attentive care. Reach out to ask about our services and take your mental health into your hands.
                        </div>
                    </div>
                </div>
                <div className="row jc-center mb-4" id="Counseling">
                    <div className="col-sm-12 col-md-10 ta-center jc-center">
                        <h3>
                            Counseling for a Variety of Situations
                        </h3>
                        <p>
                            Our therapeutic treatment services can address a variety of mental health struggles, including ADD,
                            ADHD, depression, bipolar disorder, addiction, OCD, and more. We understand how difficult mental
                            illness can make your day-to-day living. Our professional can help you find strategies for coping
                            and managing your condition. Reach out for our services; we&apos;re here to help you.
                        </p>
                    </div>
                </div>
                <div className="row jc-center mb-4" id="Testing">
                    <div className="col-sm-12 col-md-10 ta-center jc-center">
                        <h3>
                            Psychological Testing &amp; Evaluation
                        </h3>
                        <p>
                            Our mental health services can start with psychological testing and evaluations. We can help you
                            identify why you&apos;re hitting hurdles in your life. Our testing service is a great way to identify why
                            you&apos;re struggling and can help your therapist create a plan with you. If you&apos;re looking for testing for
                            mental health issues, call our office and we can get you scheduled.
                        </p>
                    </div>
                </div>
                <div className="row jc-center mb-4" id="OurServices">
                    <div className="col-sm-12 col-md-9 col-lg-7 border-main no-pad" >
                        <h3 className="fill-main md-pad">
                            Our Services
                        </h3>
                        <div className="lg-pad ta-left dsp-flex-col">
                            <p>We work with those experiencing:</p>
                            <ul>
                                <li>Anxiety/Stress/Panic Attacks</li>
                                <li>Mood Disorders (Depression/Bipolar Disorder)</li>
                                <li>ADD/ADHD</li>
                                <li>OCD (Obsessive-Compulsive Disorder)</li>
                                <li>Trauma/PTSD</li>
                                <li>Addictions &amp; Co-Occurring Disorders</li>
                            </ul>
                            <p className="no-margin">Psychological Testing/Evaluation</p>
                            <p className="disclaimer no-margin">*List is not all inclusive</p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}
