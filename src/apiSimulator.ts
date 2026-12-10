interface ProductCatalog {
    id: number;
    name: string;
    price: number;
}

interface Review {
    id: number;
    productId: number;
    username: string;
    comment: string;
    rating: number;
}

interface SalesReport{
    
}

function simulateAPI() {
     const fetchProductCatalog = (): Promise<ProductCatalog[]>  => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (Math.random() < 0.8) {
                    resolve([
                        { id: 1, name: "Laptop", price: 1200 },
                        { id: 2, name: "Headphones", price: 200 },
                        { id: 3, name: "Printer", price: 500 },
                        { id: 4, name: "Monitor", price: 300 },
                        { id: 5, name: "Keyboard", price: 30 },
                    ]);
                } else {
                    reject("Failed to fetch product catalog");
                }
            }, 1000);
        });
    };
}