export default function Products({img, title, btn, text, price, icon}) {

    return(
         <div className="product-card">
        <div className="product-img">
            <img src={img} alt=""/> 
            {/* "./src/images/spresso.jpg" */}
        </div>
    
        <div className="product-info">
            <div className="product-tag">{btn}</div>
            <h2 className="product-title">{title}</h2>
            <p className="product-desc">{text}</p>
            <div className="product-footer">
                <div className="product-price">{price}</div>
                <div className="rating">
                    <i className={icon}></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                    <i className="fa fa-star"></i>
                </div>
            </div>
        </div>
        </div>
    )
    
}