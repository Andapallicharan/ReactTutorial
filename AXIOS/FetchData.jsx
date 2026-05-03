// import React, { useEffect, useState } from "react";
// import Axios from "axios"; //Install Axios - npm i axios
// const FetchData = () => {
// let [products, setProducts] = useState([]);
//   let apiOne = async () => {
// let {
//   data: { products },
// } = await Axios.get("https://dummyjson.com/products");
//     let urlOne = await Axios.get("https://dummyjson.com/products");
//     let {
//       data: { products },
//     } = urlOne;
// setProducts(productsList);
//     console.log(products);
//   };
//   useEffect(() => {
//     apiOne();
//   }, []);
//   return (
//     <div>
//       Hello
//       {/* {products.map((ele) => {
//         return <p key={ele.id}>{ele.title}</p>;
//       })} */}
//     </div>
//   );
// };

// export default FetchData;
//!Example 1
import React, { useEffect, useState } from "react";
import Axios from "axios";
const fetchdata = () => {
  let [data, setData] = useState(null);
  let api1 = async () => {
    let {data: { products }} = await Axios.get("https://dummyjson.com/products");
    setData(products);
  };
  useEffect(() => {
    api1();
  }, []);
  return (
    <table border="1" cellPadding="10" rules="all" width="100%">
      <caption>Products</caption>
      <thead>
        <tr>
          <td>Sl.No</td>
          <td>Name</td>
          <td>Description</td>
          <td>Category</td>
          <td>Ratings</td>
          <td>Price</td>
          <td>Image</td>
        </tr>
      </thead>
      <tbody>
        {data == null ? (<tr><td>Loading...</td></tr>) : (
          data.map((product) => {
            return (
              <tr>
                <td>{product.id}</td>
                <td>{product.title}</td>
                <td>{product.description}</td>
                <td>{product.category}</td>
                <td>{product.rating}⭐</td>
                <td>${product.price}</td>
                <td>
                  <img src={product.images}
                    alt={product.name}
                    width="200"
                    height="200"
                  />
                </td>
              </tr>
            );
          }))}
      </tbody>
    </table>
  )};
export default fetchdata;
