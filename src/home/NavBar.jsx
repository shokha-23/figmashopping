import React from 'react'
import { Firstnav, MainComp, Navbar, Pinko, PinkoButtno, Psale, Secondnav, Shoppingcart, Shoppingcartt, Span, Spans, Upnav } from '../styles/Home-comp-style'
import NearMeIcon from '@mui/icons-material/NearMe';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LanguageIcon from '@mui/icons-material/Language';
import PaidIcon from '@mui/icons-material/Paid';
import MenuIcon from '@mui/icons-material/Menu';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import LoginIcon from '@mui/icons-material/Login';
import SearchIcon from '@mui/icons-material/Search';
import trendywoman from '../assets/trendywoman.png'
import { Link } from 'react-router-dom';

const NavBarcomp = () => {
    return (
        <MainComp>
            <div>

                <Upnav>
                    <div>
                        <Span><NearMeIcon />Shipping location- </Span>
                    </div>
                    <Spans>
                        <Span><AccessTimeIcon />How we are doing now</Span>
                        <Span><LanguageIcon />English</Span>
                        <Span><PaidIcon />USD</Span>
                    </Spans>
                </Upnav>


                <Navbar>
                    <Firstnav>
                        <div><MenuIcon style={{ cursor: 'pointer' }} /></div>
                        <div><h1 style={{
                            marginLeft: "200px"
                        }}>BLOSSOM</h1></div>
                        <Shoppingcart>
                            <Span><ShoppingCartIcon style={{ cursor: 'pointer' }} /></Span>
                            <Span><FavoriteBorderIcon style={{ cursor: 'pointer' }} /></Span>
                            <Link to={"/SignUp"}>
                                <Span style={{ cursor: 'pointer' }}><LoginIcon /> LogIn</Span>
                            </Link>
                        </Shoppingcart>
                    </Firstnav>
                    <Secondnav>
                        <Shoppingcartt>
                            <span>Ideas</span>
                            <span>New</span>
                            <span>Clothing</span>
                            <span>Shoes</span>
                            <span>Accessories</span>
                            <span>Brands</span>
                            <span>Sports</span>
                            <span>Premium</span>
                            <span style={{
                                color: "#CC4E4E"
                            }}>Sale</span>
                        </Shoppingcartt>
                        <div>
                            <SearchIcon style={{ cursor: 'pointer' }} />
                        </div>
                    </Secondnav>
                </Navbar>

                <div
                    style={{
                        backgroundImage: `url(${trendywoman})`,
                        width: '100%',
                        height: '650px',
                        display: 'flex',
                        color: 'white',
                        padding: '20px 0'
                    }}
                >

                    <Pinko>
                        <h1 style={{ marginRight: '180px' }}>PINKO</h1>
                        <Psale>
                            <h1 style={{ fontSize: '80px' }}>Premium sale-50%</h1>
                            <PinkoButtno>Premium shop</PinkoButtno>
                        </Psale>
                    </Pinko>
                </div>

            </div>
        </MainComp>
    )
}

export default NavBarcomp
