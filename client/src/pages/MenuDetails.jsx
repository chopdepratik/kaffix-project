import { useEffect, useState } from "react";
import CommonHero from "../components/CommonHero";
import Menu, { MenuItem } from "../components/Menu";
import SpecialMenu from "../components/SpecialMenu";
import "./MenuDetails.css";
import { STRAPI_URL, getImageUrl } from "../api";

function MenuDetails() {
    const [menuData, setMenuData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMenu = async () => {
            try {
                const res = await fetch(`${STRAPI_URL}/api/menu-datas?populate=image`);
                const data = await res.json();
                // map data to match MenuItem props
                const mappedData = data.data.map(item => ({
                    id: item.id,
                    name: item.name,
                    price: `$${item.price.toFixed(2)}`,
                    img: getImageUrl(item.image?.url),
                    highlight: false,
                }));
                setMenuData(mappedData);
            } catch (err) {
                console.error("Failed to fetch menu:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchMenu();
    }, []);

    if (loading) return <p>Loading menu...</p>;

    return (
        <div>
            <CommonHero title="Menu Details" />
            <SpecialMenu />

            <div className="menu-menuDetails">
                <h2>Discover Our Menu</h2>
                <p>
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Minus, cupiditate?
                    Distinctio perferendis incidunt fugit. Dolores doloremque, voluptas amet mollitia
                    culpa, laudantium nam, quidem facilis autem itaque eius. Natus, sapiente aspernatur?
                </p>

                <div className="menu-grid">
                    {menuData.map((item) => (
                        <MenuItem key={item.id} item={item} />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default MenuDetails;
