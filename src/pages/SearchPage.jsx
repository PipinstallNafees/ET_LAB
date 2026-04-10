import { useParams } from "react-router-dom";
// ... other imports

const SearchPage = () => {
    const { searchKey } = useParams(); // Get the key from the URL
    const [allItems, setAllItems] = useState([]);
    const [displayItems, setDisplayItems] = useState([]);

    useEffect(() => {
        const loadItems = async () => {
            const res = await API.get('/items');
            setAllItems(res.data);
            
            // If there's a searchKey in the URL, filter immediately
            if (searchKey) {
                const filtered = res.data.filter(item => 
                    (item.itemName || item.name).toLowerCase().includes(searchKey.toLowerCase())
                );
                setDisplayItems(filtered);
            } else {
                setDisplayItems(res.data);
            }
        };
        loadItems();
    }, [searchKey]); // Re-run when the searchKey in the URL changes

    // ... rest of your component
};