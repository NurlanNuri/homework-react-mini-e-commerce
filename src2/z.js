/* 

!Product E-commerce App!

1: GetProducts: Fetches product data from an API.

2: handleData: Handles fetching product data and updating the state. It also handles error notifications if the data fetching fails.

3: addToTable: Adds a product to the cart if it's not already in the cart. It updates the state and stores the cart in localStorage.

4: alreadyAdded: Checks if a product is already added to the cart.

5: useEffect: Fetches product data on initial load and retrieves any previously stored cart items from localStorage.

6: toast.success: Displays a success notification when a product is added to the cart.

7: toast.warning: Displays a warning notification if a product already exists in the cart.

8: localStorage.setItem: Saves the cart data to localStorage.

9: localStorage.getItem: Retrieves the cart data from localStorage.

Api:
https://dummyjson.com/products

Link:
https://topic-5.vercel.app/

*/


/* 

import { toast } from "react-toastify";

toast.success("Success! 🎉");
toast.error("Something went wrong 😬");
toast.info("Just so you know...");
toast.warn("Careful there...");

<ToastContainer
  position="top-right"
  autoClose={3000}
  hideProgressBar={false}
  closeOnClick
  pauseOnHover
/>

*/