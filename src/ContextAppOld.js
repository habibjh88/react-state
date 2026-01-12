import React, {createContext, useContext, useState} from "react";
import {ToastContainer, toast, Bounce} from 'react-toastify';

/**
 * 1. Create Context
 */
const InventoryContext = createContext();

/**
 * 2. Provider Component
 * It's a higher order component. that warap main App comonent with all data
 */
export function InventoryProvider({children}) {
    const [items, setItems] = useState([
        {id: 1, name: "Burger", quantity: 10},
        {id: 2, name: "Pizza", quantity: 5},
    ]);

    const addItem = (item) => {
        setItems((prev) => [...prev, item]);
    };

    const updateQuantity = (id, quantity) => {
        setItems((prev) =>
            prev.map((item) =>
                item.id === id ? {...item, quantity} : item
            )
        );
    };

    return (
        <InventoryContext.Provider
            value={{
                items,
                addItem,
                updateQuantity,
            }}
        >
            {/* consumer component */}
            {children}
        </InventoryContext.Provider>
    );
}

/**
 * 3. Custom Hook (Best Practice)
 */
export function useInventory() {
    const context = useContext(InventoryContext);
    if (!context) {
        throw new Error("useInventory must be used within InventoryProvider");
    }
    return context;
}

/**
 * 4. Consumer Component
 */
function InventoryList() {
    const {items, addItem, updateQuantity} = useInventory();
    const [pname, setPname] = useState("");
    const [quantity, setQuantity] = useState("");

    const handleAddItem = () => {

        if (!pname || !quantity) {
            return;
        }


        const qnt = Number(quantity);

        if(isNaN(qnt)){
            toast.error('🦄 Wow so easy!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Bounce,
            });
            return;
        }

        addItem({
            id: Date.now(),
            name: pname,
            quantity: qnt
        })
        setPname("")
        setQuantity("");

        toast.success(' Added Successfully', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            transition: Bounce,
        });
    }

    return (
        <div style={{width:'400px', margin:"auto"}}>
            <h2>ContextAPI: Food Menu Inventory</h2>

            <div style={{border: "1px solid black", padding: "15px"}}>

                <input
                    type="text"
                    value={pname}
                    onChange={(e) => setPname(e.target.value)}
                    placeholder="Enter name"/>

                <input type="text"
                       value={quantity}
                       placeholder="Set quantity"
                       onChange={(e) => setQuantity(e.target.value)}/>

                <button onClick={() => handleAddItem()}>Add Item</button>
                <ToastContainer />
            </div>


            {items.map((item) => (
                <div key={item.id} style={{marginBottom: "8px"}}>
                    <strong>{item.name}</strong> — Qty: {item.quantity}
                    <button
                        style={{marginLeft: "8px"}}
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                        +
                    </button>
                </div>
            ))}
        </div>
    );
}

/**
 * 5. App Component
 */
export default function ContextApp() {
    return (
        <InventoryProvider>
            <InventoryList/>
        </InventoryProvider>
    );
}