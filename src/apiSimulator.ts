//interface

interface ProductCatalog {
  id: number;
  name: string;
  price: number;
}

interface ProductReviews {
  id: number;
  productId: number;
  username: string;
  comment: string;
  rating: number;
}

interface SalesReport {
  totalSales: number;
  unitsSold: number;
  averagePrice: number;
}

// MocData
const productsCatalog: ProductCatalog[] = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Headphones", price: 200 },
  { id: 3, name: "Printer", price: 500 },
  { id: 4, name: "Monitor", price: 300 },
  { id: 5, name: "Keyboard", price: 30 },
];

const productsReviews: ProductReviews[] = [
  // Laptop (productId: 1)
  {
    id: 1,
    productId: 1,
    username: "John",
    comment: "Excellent laptop! Very fast and reliable.",
    rating: 5,
  },
  {
    id: 2,
    productId: 1,
    username: "Anna",
    comment: "Good performance, but the battery could be better.",
    rating: 4,
  },

  // Headphones (productId: 2)
  {
    id: 3,
    productId: 2,
    username: "Mike",
    comment: "Great sound quality and comfortable design.",
    rating: 5,
  },
  {
    id: 4,
    productId: 2,
    username: "Sarah",
    comment: "Good headphones, but noise cancellation is average.",
    rating: 4,
  },

  // Printer (productId: 3)
  {
    id: 5,
    productId: 3,
    username: "David",
    comment: "Easy to set up and prints very clearly.",
    rating: 5,
  },
  {
    id: 6,
    productId: 3,
    username: "Emily",
    comment: "Printing speed is a little slow.",
    rating: 3,
  },

  // Monitor (productId: 4)
  {
    id: 7,
    productId: 4,
    username: "Robert",
    comment: "Beautiful display with excellent colors.",
    rating: 5,
  },
  {
    id: 8,
    productId: 4,
    username: "Lisa",
    comment: "Good monitor for everyday work.",
    rating: 4,
  },

  // Keyboard (productId: 5)
  {
    id: 9,
    productId: 5,
    username: "James",
    comment: "Very comfortable keys and nice design.",
    rating: 5,
  },
  {
    id: 10,
    productId: 5,
    username: "Olivia",
    comment: "Good value for the price.",
    rating: 4,
  },
];

// Filter

export const fetchProductCatalog = (): Promise<ProductCatalog[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.8) {
        resolve(productsCatalog);
      } else {
        reject(new Error("Failed to fetch product catalog"));
      }
    }, 1000);
  });
};

export  const fetchProductReviews = (productId: number): Promise<ProductReviews[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const productReviews = productsReviews.filter(
        (review) => review.productId === productId,
      );
      if (productReviews.length === 0) {
        reject(
          new Error(`Failed to fetch reviews for product ID ${productId}.`),
        );
        return;
      }
      resolve(productReviews);
    }, 1500);
  });
};

export const fetchSalesReport = (): Promise<SalesReport> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.3) {
        resolve({
          totalSales: 15000,
          unitsSold: 300,
          averagePrice: 50,
        });
      } else {
        reject(new Error("Failed to fetch product catalog"));
      }
    }, 1000);
  });
};
