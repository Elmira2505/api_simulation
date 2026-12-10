import {
  fetchProductCatalog,
  fetchProductReviews,
  fetchSalesReport,
} from "./apiSimulator.js";

function dataProducts() {
  fetchProductCatalog()
    .then((productsCatalog) => {
        console.log("PRODUCTS CATALOG");
        console.log(productsCatalog);

        const reviews = productsCatalog.
        map((product) => {
        return  fetchProductReviews(product.id)
        })
         return Promise.all(reviews)
    })
            .then((review) => {
                console.log("PRODUCT REVIEW");
          console.log(review);
          return fetchSalesReport()
            })
        .then((salesReport) => {
          console.log("SALES REPORT");
          console.log(salesReport);
         }) 
      
        
        .catch ((error: Error) => {
          console.error("API ERROR", error.message);
        })
        .finally(() => {
          return console.log("all API calls have been attempted");
        });

    }       
        dataProducts()
        
 