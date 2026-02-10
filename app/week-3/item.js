export default function Item({ name, quantity, category }) {
    return (
        <li className="p-4 m-2 border rounded">
            <h2 className="font-bold">{name}</h2>
            <p>Quantity: {quantity}</p>
            <p>Category: {category}</p>
        </li>
    );
}