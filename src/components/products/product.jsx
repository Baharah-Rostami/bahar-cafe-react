import Products from "./productPart";

export default function ProductSection() {
    const products =[
        {
            img: "./src/images/spresso.jpg",
            btn : "BESTSELLER",
            title : "Espressso",
            price: "5.99$",
            text :"Espressso gives a quick boost of energy because it's strong and high in caffeine. Good😊 to staying awake.",
            icon: "fa fa-star"
        },
        {
            img: "./src/images/capuccino.jfif",
            btn : "BESTSELLER",
            title : "Cappuccino",
            price: "10.99$",
            text :"Cappuccino gives a cozy feeling, and the foam gives a soft, fluffy sensation with each sip. Good😊 for starting your day. ",
            icon: "fa fa-star"
        },
         {
            img: "./src/images/amricano.jpg",
            btn : "BESTSELLER",
            title : "Americano",
            price: "7.99$",
            text :"Americano gives a warm feeling, which is not too strong or weak. Good😊 for relaxing and focused energy.",
            icon: "fa fa-star"
        },
    ]
    return(
           <div className="product-section" id="product">
        <div className="container">
            <div className="section-header">
                <h2 className="section-title">Signature Coffee Blends</h2>
                <p className="section-desc">Coffee products wake you up, warm your soul, and bring comfort in every sip.</p>
            </div>
            <div className="product-grid">
                {products.map((product) =>(
                    <Products img={product.img} btn={product.btn} title={product.title}
                    price={product.price} text={product.text} icon={product.icon}/>
                ))}
         </div>
        </div>
     </div>
    )
}