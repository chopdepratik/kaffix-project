import CommonHero from "../components/CommonHero"
import Menu, { MenuItem } from "../components/Menu"
import SpecialMenu from "../components/SpecialMenu"
import "../pages/MenuDetails.css"

function MenuDetails() {
    const menuData = [
        { id: 1, name: 'Choco Coffee', price: '$3.00', img: 'https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-5PXH6BL.png' },
        { id: 2, name: 'Matcha Latte', price: '$3.00', img: 'https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-6CKM9ZR.png', highlight: true },
        { id: 3, name: 'Vanilla Latte', price: '$2.00', img: 'https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-VY276CN.png' },
        { id: 4, name: 'Cappucino', price: '$2.00', img: 'https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-5PXH6BL.png' },
        { id: 5, name: 'Caramel Latte', price: '$2.00', img: 'https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-6CKM9ZR.png' },
        { id: 6, name: 'Espresso', price: '$1.00', img: 'https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-VY276CN.png' },
    ];
    return (
        <div>
            <CommonHero title="Menu Details" />
            <SpecialMenu />
            <div className="menu-menuDetails">
                <h2>
                    Discover Our Menu
                </h2>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Minus, cupiditate? Distinctio perferendis incidunt fugit. Dolores doloremque, voluptas amet mollitia culpa, laudantium nam, quidem facilis autem itaque eius. Natus, sapiente aspernatur?
                </p>
                <div className="menu-grid">
                    {menuData.map((item) => (
                        <MenuItem key={item.id} item={item} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default MenuDetails