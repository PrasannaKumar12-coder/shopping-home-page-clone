import { RiArrowDropDownFill } from "react-icons/ri";
import { IoSearchSharp } from "react-icons/io5";
import { IoMenuOutline } from "react-icons/io5";

import * as React from 'react';
import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import Badge, { badgeClasses } from '@mui/material/Badge';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCartOutlined';
import { CiLocationOn } from "react-icons/ci";

import './Navbar.css';
import './BottomNavbar.css'

const Navbar = () => {
    const CartBadge = styled(Badge)`
        & .${badgeClasses.badge} {
            top: -12px;
            right: -6px;
        }
    `;

    return (
        <>
            <div className="navbar-container">
                {/* brand name */}
                <div className='brand-container'>
                    <a href="#Home"><img src="https://res.cloudinary.com/dynzcyksv/image/upload/v1756615687/amazon_logo_sbmihj.png" alt="amazon" className='amazon-image' /></a>
                </div>

                {/* location */}
                <div className='location-container'>
                    <div className='location-icon'>
                        <span className='location-image' ><CiLocationOn/></span>
                    </div>
                    <div className='location-text'>
                        <p className='delivery-text'>Delivering to Tanuku 534211</p>
                        <p className='update-location'>Update Location</p>
                    </div>
                </div>

                {/* search */}
                <div className="search-container">
                    <div className="search-dropdown">
                        <p className="dropdown-text">All <RiArrowDropDownFill className="dropdown-icone" /></p>
                    </div>
                    <input type="text" className="search-input" placeholder="Search Amazon.in" />
                    <div className="search-button">
                        <span><IoSearchSharp /></span>
                    </div>
                </div>

                {/* language */}
                <div className='language-container'>
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmHqUFx4yBWukSFU98PfOvQaSbIoVjgSz6tA&s" alt="indian flag" className='indian-flag' />
                    <p className="language-text">EN <RiArrowDropDownFill className="dropdown-iconu" /></p>
                </div>

                {/* signIn */}
                <div className="signin-container">
                    <p className="signin-greeting ">Hello, sign in</p>
                    <p className="account-text ">Accounts & Lists <RiArrowDropDownFill className="dropdown-icons " /></p>
                </div>

                {/* returns */}
                <div className="returns-container">
                    <p className="returns-text">Returns</p>
                    <p className="orders-text">& Orders</p>
                </div>

                {/* cart  */}
                <div className="cart-container">
                    <IconButton className="cart-icon-button">
                        <ShoppingCartIcon sx={{ color: "white" }} className="cart-icon" />
                        <CartBadge badgeContent={1} color="primary" className="cart-number" overlap="circular" />
                    </IconButton>
                    <p className="cart-text">Cart</p>
                </div>
            </div>


            {/* bottom navbar */}

                <div className="bottom-navbar" style={{ display: "flex", cursor: "pointer" }} >
                    <div style={{ display: "flex", gap: "3px", marginRight: "15px" }}>
                        <p className="iconse"><IoMenuOutline /></p>
                        <p className="menu-name" style={{ marginTop: "1px" }}>All</p>
                    </div>
                    <div className="nav-bottom-items" >

                        {["Fresh", "Sell", "Bestsellers",
                            "Today's Deals", "Mobiles", "Prime", "Customer service", "Electronics"
                            , "Fashion", "New Releases", "Mx Player", "Home & Kitchen", "Amazon Pay", "Computers", "Books",
                            "Beauty & Personal Care"
                        ].map((val, idx) => (
                            <p className="bordering" key={idx}>{val}</p>
                        ))}


                    </div>
                </div>
        </>
    )
}
export default Navbar;