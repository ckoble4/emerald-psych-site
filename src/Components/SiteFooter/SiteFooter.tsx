import React from 'react';
import './SiteFooter.css';

interface SiteFooterProps {
    pageWidth: number;
    setHeight: (num: number) => void;
}

export default class SiteFooter extends React.Component<SiteFooterProps> {
    constructor(props: SiteFooterProps) {
        super(props);
        setTimeout(() => {
            const height = (document.getElementById('footer')?.clientHeight ?? 80) + 25;
            this.props.setHeight(height);
        }, 1000);
    }

    render() {
        return (
            <footer id="footer" className="row">
                <div className="ac-center ta-center jc-center my-1 col-md-12 col-lg-4">
                    <img className="logo" src="logo.png" alt="Emerald Psychological Services logo">
                    </img>
                </div>
                <div className="ac-center ta-center jc-center my-1 info col-md-12 col-lg-4">
                    123 Main St., Suite 100
                    <br />
                    Phone: (555) 010-0100
                    <br />
                    Fax: (555) 010-0101
                </div>
                <div className="ac-center ta-center jc-center my-1 info col-md-12 col-lg-4">
                    Archived 2022 Demo Site
                </div>
            </footer>
        );
    }
}
