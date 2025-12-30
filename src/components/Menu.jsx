import { Component } from "react";

export default class Menu extends Component {
    constructor(props) {
        super(props);

        this.state = {
            selectedCategory: "Chicken Buckets",
            menuData: {
                "Chicken Buckets": [
                    {
                        name: "Wednesday Bucket",
                        desc: "10 pcs of Hot & Crispy Chicken",
                        price: "₹699",
                        img: "https://c.pxhere.com/photos/3b/93/photo-1613918.jpg!d"
                    },
                    {
                        name: "Family Feast",
                        desc: "6 pcs chicken, fries & Pepsi",
                        price: "₹859",
                        img: "https://cdn.pixabay.com/photo/2016/03/05/19/02/buffalo-wings-1239237_1280.jpg"
                    },
                    {
                        name: "Bucket for Two",
                        desc: "5 pcs Hot & Crispy Chicken",
                        price: "₹599",
                        img: "https://cdn.pixabay.com/photo/2017/02/16/23/10/fried-chicken-2074724_1280.jpg"
                    },
                    {
                        name: "Peri Peri Bucket",
                        desc: "6 pcs spicy peri peri chicken",
                        price: "₹699",
                        img: "https://c.pxhere.com/photos/95/29/Burger-1616988.jpg!d"
                    },
                    {
                        name: "Smoky Grilled Bucket",
                        desc: "6 pcs grilled smoky chicken",
                        price: "₹699",
                        img: "https://cdn.pixabay.com/photo/2014/12/21/23/28/grilled-chicken-576101_1280.jpg"
                    }
                ],

                "Burgers": [
                    {
                        name: "Classic Zinger Burger",
                        desc: "Crispy chicken fillet with mayo",
                        price: "₹199",
                        img: "https://c.pxhere.com/photos/15/05/Burger-1611016.jpg!d"
                    },
                    {
                        name: "Zinger with Cheese",
                        desc: "Zinger burger with cheese slice",
                        price: "₹219",
                        img: "https://c.pxhere.com/photos/e4/cb/bread_bun_burger_cheese_cheeseburger_close_up_delicious_fast_food-1556449.jpg!d"
                    },
                    {
                        name: "Chicken & Krushers Burger",
                        desc: "Spicy chicken burger",
                        price: "₹179",
                        img: "https://cdn.pixabay.com/photo/2014/10/23/18/05/burger-500054_1280.jpg"
                    },
                    {
                        name: "Double Down Burger",
                        desc: "Double chicken fillet with cheese",
                        price: "₹249",
                        img: "https://cdn.pixabay.com/photo/2017/03/16/10/41/burger-2140757_1280.jpg"
                    },
                    {
                        name: "Veg Zinger Burger",
                        desc: "Veg patty with crispy coating",
                        price: "₹179",
                        img: "https://cdn.pixabay.com/photo/2016/03/05/19/02/burger-1238246_1280.jpg"
                    }
                ],

                "Box Meals": [
                    {
                        name: "All-in-One Box",
                        desc: "Burger, chicken, fries & Pepsi",
                        price: "₹299",
                        img: "https://c.pxhere.com/photos/3a/01/photo-1618538.jpg!d"
                    },
                    {
                        name: "Zinger Tandoori Box",
                        desc: "Tandoori zinger + chicken",
                        price: "₹329",
                        img: "https://cdn.pixabay.com/photo/2016/11/21/15/46/chicken-wings-1845167_1280.jpg"
                    },
                    {
                        name: "Popcorn Chicken Box",
                        desc: "Popcorn chicken with fries",
                        price: "₹279",
                        img: "https://cdn.pixabay.com/photo/2017/02/16/10/43/chicken-2072157_1280.jpg"
                    },
                    {
                        name: "Classic Chicken Box",
                        desc: "Hot & crispy chicken meal",
                        price: "₹349",
                        img: "https://cdn.pixabay.com/photo/2016/03/05/19/02/buffalo-wings-1239237_1280.jpg"
                    },
                    {
                        name: "Veg Meal Box",
                        desc: "Veg burger with fries & drink",
                        price: "₹249",
                        img: "https://c.pxhere.com/photos/3b/93/photo-1613918.jpg!d"
                    }
                ],

                "Beverages": [
                    {
                        name: "Pepsi 475ml",
                        desc: "Chilled Pepsi bottle",
                        price: "₹57",
                        img: "https://c.pxhere.com/photos/15/05/Burger-1611016.jpg!d"
                    },
                    {
                        name: "7UP Can",
                        desc: "Refreshing lemon soda",
                        price: "₹57",
                        img: "https://c.pxhere.com/photos/3a/01/photo-1618538.jpg!d"
                    },
                    {
                        name: "Mirinda",
                        desc: "Orange flavoured soda",
                        price: "₹57",
                        img: "https://c.pxhere.com/photos/15/05/Burger-1611016.jpg!d"
                    },
                    {
                        name: "Mountain Dew",
                        desc: "Citrus blast energy drink",
                        price: "₹57",
                        img: "https://c.pxhere.com/photos/e4/cb/bread_bun_burger_cheese_cheeseburger_close_up_delicious_fast_food-1556449.jpg!d"
                    },
                    {
                        name: "Water Bottle",
                        desc: "Packaged drinking water",
                        price: "₹30",
                        img: "https://c.pxhere.com/photos/3b/93/photo-1613918.jpg!d"
                    }
                ]
            }
        };
    }



    changeCategory = (category) => {
        this.setState({ selectedCategory: category });
    };

    render() {
        const { menuData, selectedCategory } = this.state;

        return (
            <div className="menu-layout">
                <aside className="menu-sidebar">
                    <h2>KFC MENU</h2>
                    <ul>
                        {Object.keys(menuData).map(category => (
                            <li
                                key={category}
                                // className={selectedCategory === category ? "active" : ""}
                                onClick={() => this.changeCategory(category)}
                            >
                                {category}
                            </li>
                        ))}
                    </ul>
                </aside>

                <section className="menu-content">
                    <h1>{selectedCategory}</h1>

                    <div className="items">
                        {menuData[selectedCategory].map((item, index) => (
                            <div className="menu-card" key={index}>
                                <img src={item.img} alt={item.name} />
                                <h3>{item.name}</h3>
                                <p>{item.desc}</p>
                                <div className="price">{item.price}</div>
                                <button>Add to Cart</button>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        );
    }
}
