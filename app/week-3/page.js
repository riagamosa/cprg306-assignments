import Item from "./item";
import GroceryItemList from "./GroceryItemList";

export default function Page() {
    return (
        <main>
            <h1 className="font-bold text-center">Shopping List</h1>
            <GroceryItemList />
        </main>
    );
}