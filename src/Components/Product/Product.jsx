import { useState } from 'react';
import './Product.css'
import { BsGlobe2 } from "react-icons/bs";


const ProductItem = ({ name, img1, p1, img2, p2, img3, p3, img4, p4, cardExplore }) => {
    return (
        <div id='cardContainer'>
            <div><h2 className='card-name'>{name}</h2></div>
            <div>
                <div style={{ display: "flex", gap: "10px" }}>
                    <div >
                        <img src={img1} className='card-img' alt={p1} />
                        <p className='card-info'>{p1}</p>
                    </div>
                    <div>
                        <img src={img2} className='card-img' alt={p2} />
                        <p className='card-info'>{p2}</p>
                    </div>
                </div>
                <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                    <div>
                        <img src={img3} className='card-img' alt={p3} />
                        <p className='card-info'>{p3}</p>
                    </div>
                    <div>
                        <img src={img4} className='card-img' alt={p4} />
                        <p className='card-info'>{p4}</p>
                    </div>
                </div>
            </div>
            <p className='bottom-name' >{cardExplore}</p>
        </div>
    )
}

const Product = () => {
    const [activeImage, setActiveImage] = useState(0);

    const imageData = [
        {
            id: 0,
            mainImage: "https://m.media-amazon.com/images/I/71Zf9uUp+GL._AC_SY175_.jpg",
            title: "₹249",
            description: "Beautiful view of snow-capped mountains"
        },
        {
            id: 1,
            mainImage: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e",
            title: "Coastal Scene",
            description: "Rocky coastline with crashing waves"
        },
        {
            id: 2,
            mainImage: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
            title: "Lakeside View",
            description: "Serene lake surrounded by autumn trees"
        },
        {
            id: 3,
            mainImage: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890",
            title: "Cloudy Skies",
            description: "Dramatic cloud formation over the horizon"
        }
    ];

    const handleThumbnailClick = (index) => {
        setActiveImage(index);
    };

    const bikeImages = [
        'https://m.media-amazon.com/images/I/51zNfi2-HlL._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/51Bwgp3URHL._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/714iYWKtY3L._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/71HaDTIOagL._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/71yMX-W42lL._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/716JVEokEQL._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/71BjxLLL-bL._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/61te4MNqDtL._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/51eCFfeV9IL._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/71sVwqAVf2L._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/61swRWTrhtL._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/711g1waxWpL._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/710t0V7tjuL._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/71ybAftbwaL._AC_SY200_.jpg'
    ]

    const trendingProducts = [
        'https://m.media-amazon.com/images/I/61UKK19d8VL._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/71gws3S21fL._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/912tcfPajcL._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/61o44bX8giL._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/81QUZjovaxL._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/7103Wl91cqL._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/515Dz3Ko3jL._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/51+WF4Y6UVL._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/616j4rzRIiL._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/81R58U5oHLL._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/51tXpFbsBzL._AC_SY200_.jpg',
        'https://m.media-amazon.com/images/I/61vGdKmtkgL._AC_SY200_.jpg'
    ]
    return (
        <div >
            {/* 1st row */}
            <div className='cards-postining' style={{ marginTop: "-23%" }}>
                {/* 1st */}
                <ProductItem
                    name="Revamp your home in style"
                    img1="https://images-eu.ssl-images-amazon.com/images/G/31/IMG20/Home/2024/Gateway/BTFGW/PCQC/New/1x/final/186x116_Home_furnishings_2._SY116_CB555624324_.jpg"
                    p1="Cushion covers, bedsheets & more"
                    img2="https://images-eu.ssl-images-amazon.com/images/G/31/IMG20/Home/2024/Gateway/BTFGW/PCQC/New/1x/final/186x116_Home_decor_1._SY116_CB555624324_.jpg"
                    p2="Figurines, vases & more"
                    img3="https://images-eu.ssl-images-amazon.com/images/G/31/IMG20/Home/2024/Gateway/BTFGW/PCQC/New/1x/final/186x116_Home_storage_1._SY116_CB555624324_.jpg"
                    p3="Home storage"
                    img4="https://images-eu.ssl-images-amazon.com/images/G/31/IMG20/Home/2024/Gateway/BTFGW/PCQC/New/1x/final/186x116_Home_lighting_2._SY116_CB555624324_.jpg"
                    p4="Lighting solutions"
                    cardExplore="See more"
                />

                {/* 2nd */}
                <ProductItem
                    name="Appliances for your home | Up to 55% off"
                    img1="https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/Appliances-QC-PC-186x116--B08RDL6H79._SY116_CB667322346_.jpg"
                    p1="Air conditioners"
                    img2="https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/Appliances-QC-PC-186x116--B08345R1ZW._SY116_CB667322346_.jpg"
                    p2="Refrigerators"
                    img3="https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/Appliances-QC-PC-186x116--B07G5J5FYP._SY116_CB667322346_.jpg"
                    p3="Microvaves"
                    img4="https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/186x116---wm._SY116_CB667322346_.jpg"
                    p4="Washing machines"
                    cardExplore='Explore all'
                />

                {/* 3rd */}
                <ProductItem
                    name="Starting ₹149 | Headphones"
                    img1="https://images-eu.ssl-images-amazon.com/images/G/31/img21/june/CE/GW/QC/PC/PC_QuadCard_boAt_0.5x._SY116_CB553870684_.jpg"
                    p1="Starting ₹249 | boAt"
                    img2="https://images-eu.ssl-images-amazon.com/images/G/31/img21/june/CE/GW/QC/PC/PC_QuadCard_Boult_0.5x._SY116_CB553870684_.jpg"
                    p2="Starting ₹349 | boult"
                    img3="https://images-eu.ssl-images-amazon.com/images/G/31/img21/june/CE/GW/QC/PC/PC_QuadCard_Noise_0.5x._SY116_CB553870684_.jpg"
                    p3="Starting ₹649 | Noise"
                    img4="https://images-eu.ssl-images-amazon.com/images/G/31/img21/june/CE/MSO/PD3/PC_QuadCard_Zeb_0.5x_1._SY116_CB570220221_.jpg"
                    p4="Starting ₹349 | Zebronics"
                    cardExplore="See all offers"
                />

                {/* 4th */}
                <ProductItem
                    name="Under ₹499 | Deals on home improvement essentials"
                    img1="https://images-eu.ssl-images-amazon.com/images/G/31/img18/HomeImprovement/harsmisc/2025/March/Wipes_low_res_V1._SY116_CB549138744_.jpg"
                    p1="Under ₹199 | Cleaning supplies"
                    img2="https://images-eu.ssl-images-amazon.com/images/G/31/img18/HomeImprovement/harsmisc/2025/March/Shower_heads_low_res_V1._SY116_CB549138744_.jpg"
                    p2="Under ₹399 | Bathroom accessories"
                    img3="https://images-eu.ssl-images-amazon.com/images/G/31/img18/HomeImprovement/harsmisc/2025/March/Tools_low_res_V1._SY116_CB549138744_.jpg"
                    p3="Under ₹499 | Home tools"
                    img4="https://images-eu.ssl-images-amazon.com/images/G/31/img18/HomeImprovement/harsmisc/2025/March/Wallpapers_low_res_V1._SY116_CB549138744_.jpg"
                    p4="Under ₹299 | Wallpapers"
                    cardExplore="Explore all"
                />

            </div>

            {/* 2nd row */}
            <div className='cards-postining' style={{ marginTop: "20px" }}>
                {/* 1st */}
                <ProductItem
                    name="Automotive essentials | Up to 60% off"
                    img1="https://images-eu.ssl-images-amazon.com/images/G/31/img17/Auto/2020/GW/PCQC/Glasscare1X._SY116_CB410830553_.jpg"
                    p1="Cleaning accessories"
                    img2="https://images-eu.ssl-images-amazon.com/images/G/31/img17/Auto/2020/GW/PCQC/Rim_tyrecare1x._SY116_CB410830552_.jpg"
                    p2="Tyre & rim care"
                    img3="https://images-eu.ssl-images-amazon.com/images/G/31/img17/Auto/2020/GW/PCQC/Vega_helmet_186x116._SY116_CB405090404_.jpg"
                    p3="Helmets"
                    img4="https://images-eu.ssl-images-amazon.com/images/G/31/img17/Auto/2020/GW/PCQC/Vaccum1x._SY116_CB410830552_.jpg"
                    p4="Vaccum cleaner"
                    cardExplore="See more"
                />

                {/* 2nd */}
                <ProductItem
                    name="Up to 50% off | Baby care & toys | Amazon Brands"
                    img1="https://images-eu.ssl-images-amazon.com/images/G/31/PB/GW/PC/PC_QC_372x232_Life-Style_2_1x._SY116_CB788857785_.jpg"
                    p1="Up to 50% off | Baby dipers & wipes"
                    img2="https://images-eu.ssl-images-amazon.com/images/G/31/PB/GW/PC/PC_QC_372x232_Life-Style_1_1x._SY116_CB788857785_.jpg"
                    p2="Up to 50% | Ride ons"
                    img3="https://images-eu.ssl-images-amazon.com/images/G/31/PB/GW/PC/PC_QC_372x232_Life-Style_3_1x._SY116_CB788857785_.jpg"
                    p3="Starting ₹649 | Rc cars"
                    img4="https://images-eu.ssl-images-amazon.com/images/G/31/PB/GW/PC/PC_QC_372x232_Life-Style_4_1x._SY116_CB788857785_.jpg"
                    p4="Up to 50% off | Baby safty essentials"
                    cardExplore='Explore all'
                />

                {/* 3rd */}
                <ProductItem
                    name="Starting ₹199 | Amazon Brands & more"
                    img1="https://images-eu.ssl-images-amazon.com/images/G/31/img23/PB/March/Bikram/PC_QC_HOME_SIZE_186_2._SY116_CB567468236_.jpg"
                    p1="Starting ₹199 Bedsheets"
                    img2="https://images-eu.ssl-images-amazon.com/images/G/31/img23/PB/March/Bikram/PC_QC_HOME_SIZE_186_3._SY116_CB567468236_.jpg"
                    p2="Starting ₹199 Curtains"
                    img3="https://images-eu.ssl-images-amazon.com/images/G/31/img23/PB/March/Bikram/PC_QC_HOME_SIZE_186_4._SY116_CB567468236_.jpg"
                    p3="Minimum 40% off | Ironing board & more"
                    img4="https://images-eu.ssl-images-amazon.com/images/G/31/img18/HomeImprovement/harsmisc/2025/March/Wallpapers_low_res_V1._SY116_CB549138744_.jpg"
                    p4="Under ₹299 | Wallpapers"
                    cardExplore="Explore all"
                />

                {/* 4th */}

                <ProductItem
                    name="Starting ₹149 | Headphones"
                    img1="https://images-eu.ssl-images-amazon.com/images/G/31/img21/june/CE/GW/QC/PC/PC_QuadCard_boAt_0.5x._SY116_CB553870684_.jpg"
                    p1="Starting ₹249 | boAt"
                    img2="https://images-eu.ssl-images-amazon.com/images/G/31/img21/june/CE/GW/QC/PC/PC_QuadCard_Boult_0.5x._SY116_CB553870684_.jpg"
                    p2="Starting ₹349 | boult"
                    img3="https://images-eu.ssl-images-amazon.com/images/G/31/img21/june/CE/GW/QC/PC/PC_QuadCard_Noise_0.5x._SY116_CB553870684_.jpg"
                    p3="Starting ₹649 | Noise"
                    img4="https://images-eu.ssl-images-amazon.com/images/G/31/img21/june/CE/MSO/PD3/PC_QuadCard_Zeb_0.5x_1._SY116_CB570220221_.jpg"
                    p4="Starting ₹349 | Zebronics"
                    cardExplore="See all offers"
                />

            </div>

            {/* 3rd */}
            <div className='bike-details'>
                <div className='bikes-row'>
                    <h2 className="bike-info">Starting ₹70,348 | Set off on your next great ride </h2>
                    <p className="bike-see-more">See all offers</p>
                </div>
                <div className='img-container'>
                    {bikeImages.map((val, idx) => (
                        <img key={idx} src={val} className='bike-img' alt='name' />
                    ))}
                </div>
            </div>

            {/* 4th row */}
            <div className='bike-details'>
                <div className='bikes-row'>
                    <h2 className="bike-info">Up to 60% off | Trending products from Emerging Businesses </h2>
                    <p className="bike-see-more">See more</p>
                </div>
                <div style={{ overflowX: "scroll", display: "flex", gap: "10px", marginTop: "15px" }}>
                    {trendingProducts.map((val, idx) => (
                        <img className='bike-img' key={idx} src={val} alt='name' />
                    ))}
                </div>
            </div>

            {/* 5th row */}
            <div className='back-to-top'>
                <a href="#Home" style={{ textDecoration: "none", color: "white" }}>Back to top</a>
            </div>

            {/* 6th row */}
            <footer className='footer-container'>
                <div className='footer-info'>
                    {/* 1st */}
                    <div>
                        <h2>Get to Know Us</h2>
                        <p>About Amazon</p>
                        <p>Careers</p>
                        <p>Press Releases</p>
                        <p>Amazon Science</p>
                    </div>

                    {/* 2nd */}
                    <div>
                        <h2>Connect with Us</h2>
                        <p>Facebook</p>
                        <p>Twitter</p>
                        <p>Instagram</p>
                    </div>

                    {/* 3rd */}
                    <div>
                        <h2>Make Money with Us</h2>
                        <p>Sell on Amazon</p>
                        <p>Sell under Amazon Accelerator</p>
                        <p>Protect and Build Your Brand</p>
                        <p>Amazon Global Selling</p>
                        <p>Supply to Amazon</p>
                        <p>Become an Affiliate</p>
                        <p>Fulfilment by Amazon</p>
                        <p>Advertise Your Products</p>
                        <p>Amazon Pay on Merchants</p>
                    </div>

                    {/* 4th */}
                    <div>
                        <h2>Let Us Help You</h2>
                        <p>Your Account</p>
                        <p>Returns Centre</p>
                        <p>Recalls and Product Safety Alerts</p>
                        <p>100% Purchase Protection</p>
                        <p>Amazon App Download</p>
                        <p>Help</p>
                    </div>
                </div>

                <div className='hr-line'></div>

                <div className='logo-details'>
                    <div>
                        <img src='https://res.cloudinary.com/dynzcyksv/image/upload/v1756615687/amazon_logo_sbmihj.png' className='amazon-logo-footer' alt='amazon logo' />
                    </div>

                    <div style={{ display: "flex", gap: "20px" }}>
                        <div className='language-containers'>
                            <BsGlobe2 />
                            <span> English</span>

                        </div>
                        <div className='language-containers'>
                            <img style={{ height: "13px" }} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmHqUFx4yBWukSFU98PfOvQaSbIoVjgSz6tA&s" alt="" />
                            <span> India</span>

                        </div>
                    </div>

                </div>

                <div className='too-bottom'>
                    <div style={{display:"flex",gap:"20px",justifyContent: "center"}}>
                        <div>Conditions of Use & Sale</div>
                        <div>Privacy Notice</div>
                        <div>Interest-Based Ads</div>
                    </div>
                    <div style={{display:"flex",gap:"20px",justifyContent: "center",paddingTop:"10px"}}>© 1996-2025, Amazon.com, Inc. or its affiliates</div>
                </div>

            </footer>

        </div>

    )
}
export default Product