// +++++++++++++++++++++++++++
// +++++     Promise     +++++
// +++++++++++++++++++++++++++

/*
const myPromise = new Promise <string> ((resolve, reject) => {
    setTimeout(() => {
        resolve("Data received!");
    }, 1000);
    });

 myPromise
    .then ((data) => {
        console.log(data);
    })   
    .catch((error) => {
        console.error(error)
    })

 */

// +++++++++++++++++++++++++++++++++++++++
// +++++     Promise Chaining        +++++
// +++++++++++++++++++++++++++++++++++++++
/*
 fetchProductCatalog()
    .then((products) => {
        console.log(products);
        return fetchProductCatalog(products[0].id);
    })
    .then((reviews) => {
        console.log(reviews);
    })
    .catch((Error) => {
        console.error(error);        
    })
    .finally(() => {
        console.log("API calls complited")
    })
*/

// +++++++++++++++++++++++++++++++++
// +++++     setTimeout        +++++
// +++++++++++++++++++++++++++++++++

/*
setTimeout(() => {
    console.log("API responce received")
}, 1000);
*/

// +++++++++++++++++++++++++++++++++++++++++++
// +++++     Custom Error Classes        +++++
// +++++++++++++++++++++++++++++++++++++++++++
/*
class NetworkError extends Error{
    constructor(message: string){
        super (message);
        this.name = "NetworkError"
    }
}
throw new NetworkError("network connection failed");

*/