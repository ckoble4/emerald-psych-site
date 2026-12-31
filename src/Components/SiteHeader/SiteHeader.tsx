import React from 'react';
import './SiteHeader.css';
import { Link, NavLink } from 'react-router-dom';
import { Navbar, Dropdown, DropdownButton } from 'react-bootstrap';

interface SiteHeaderProps {
    pageWidth: number;
}

export default class SiteHeader extends React.Component<SiteHeaderProps> {
    render() {
        return (
            <Navbar sticky="top">
                <span className={this.props.pageWidth >= 800 ? "fullNav" : "hideNav"}>
                    <div className="row jc-left no-pad">
                        <img className="logo" src="logo.png" alt="Emerald Psychological Services logo">
                        </img>
                    </div>
                    <span>
                    </span>
                    <NavLink to="/" className={(navData) => navData.isActive ? "active" : ""}>
                        Home
                    </NavLink>
                    <NavLink to='/services' className={(navData) => navData.isActive ? "active" : ""}>
                        Services
                    </NavLink>
                    <NavLink to='/staff' className={(navData) => navData.isActive ? "active" : ""}>
                        Staff
                    </NavLink>
                    <NavLink to='/contact' className={(navData) => navData.isActive ? "active" : ""}>
                        Contact
                    </NavLink>
                </span>
                <span className={this.props.pageWidth < 800 ? "mobileNav" : "hideNav"}>
                    <div className="row jc-left">
                        <img className="logo" src="logo.png" alt="Emerald Psychological Services logo">
                        </img>
                    </div>
                    <span>
                    </span>
                    <Dropdown>
                        <DropdownButton title="Menu" id="menuDropdown" align="end">
                            <Dropdown.Item as={Link} to="/">
                                Home
                            </Dropdown.Item>
                            <Dropdown.Item as={Link} to='/services'>
                                Services
                            </Dropdown.Item>
                            <Dropdown.Item as={Link} to='/staff'>
                                Staff
                            </Dropdown.Item>
                            <Dropdown.Item as={Link} to='/contact'>
                                Contact
                            </Dropdown.Item>
                        </DropdownButton>
                    </Dropdown>
                </span>
            </Navbar>
        );
    }
}