// import React from "react";
// //!18|03|2026
// //*Class Based component
// class App extends React.Component {
//   render() {
//     return <h1>Hello,I'm class based Component.</h1>;
//   }
// }
// export default App;

// import { Fragment } from "react";

// //*Function Based component
// const App = () => {
//   return <h1>Hi,I'm Function Based Component.</h1>;
// };

// import JavascriptXml from "./JavascriptXml";
// import Trainer from "./props/Trainer";
// const App = () => {
//   let trainer1 = {
//     tname: "Pavan",
//     age: 26,
//     isMarried: true,
//     hasAttitude: undefined,
//     hasKids: null,
//     skills: ["Java", "singing", "Dancing"],
//     fun: () => "God of JAVA",
//     address: { place: "Dilshuknagar", pincode: 500060 },
//   };
//   let trainer2 = {
//     tname: "Monty",
//     age: 28,
//     isMarried: false,
//     hasAttitude: undefined,
//     hasKids: null,
//     skills: ["Python", "singing", "Dancing"],
//     fun: () => "God of Python",
//     address: { place: "Chaitanyapuri", pincode: 500060 },
//   };
//   return (
//     //!with Optimization
//     <>
//       <Trainer {...trainer1} />
//       <Trainer {...trainer2} />
//     </>
//   );
// };
// export default App;
// {
// /* <JavascriptXml/> */
// }
//!Without Optimization
/*{ <Trainer
  tname="Rahul"
  age={28}
  isMarried={false}
  hasAttitude={undefined}
  hasKids={null}
  skills={["sql", "powerBi", "plSQL"]}
  fun={() => "god of SQL"}
  address={{ place: "chaitanyapuri", pincode: 500060 }}/>
};

export default App; */
//!Jsx
// const javascriptXML = () => {
//   return <h1>JSX stands for Javascript XML</h1>;
// };
// export default javascriptXML;

//!Multiple jsx elements should be in one parent
// <ReactFragment>
// <>
//   <h1>JSX</h1>
//   <p>JavascriptXML</p>
//   <button>click</button>
// </>
// </ReactFragment>
// const App = () => {
//   return (
//     <>
//       <input type="text" />
//       <img src="./public/favicon.svg" alt="favicon" />
//     </>
//   );
// };

// export default App;
//!
//!Props Drilling - 26-06-2026
// import Anr from "./props/propsDrilling/Anr";

// const App = () => {
//   return <Anr />;
// };

// export default App;
//@Conditional Rendering
// import Cart from "../../react-tasks-a2/src/Conditional Rendering/cart";
// import Password from "./Conditional Rendering/Password";

// const App = () => {
//   return (
//     <>
//       {/* <Password isPasswordValid={true} /> */}
//       <Cart items={["Chocolates", "Weffers", "Biscuits"]} />
//     </>
//   );
// };

// export default App;

// !Events Handling
// @01-04-26
// import Events from "./Events Handling/Events";

// const App = () => {
//   return (
//     <>
//       <Events />
//     </>
//   );
// };

// export default App;

//!Hooks - useState()
//@02-04-26
// import ExampleState from "./Hooks/ExampleState";
// import State from "./Hooks/State";
// const App = () => {
//   return (
//     <>
//       {/* <State /> */}
//       {/* <ExampleState /> */}
//       <States />
//     </>
//   );
// };

// export default App;

//!useContext() - 6/4/26
// import React from "react";
// import {IceCreamContext,GulabJamunContext,MultipleContexts,TrainerContext,
// } from "./ContextHook/Instamart";
// import Lbnagar from "./ContextHook/Lbnagar";
// let products = {item1: "Bourboon",item2: "Bounty",item3: "Water Melon",
// };
// let trainers = ["monty", "Pavan", "Yasin"];
// const App = () => {
//   return (
//     <IceCreamContext.Provider value="butterScotch">
//       <GulabJamunContext.Provider value="GulabJamun">
//         <MultipleContexts.Provider value={products}>
//           <TrainerContext.Provider value={trainers}>
//             <Lbnagar />
//           </TrainerContext.Provider>
//         </MultipleContexts.Provider>
//       </GulabJamunContext.Provider>
//     </IceCreamContext.Provider>
//   );
// };

// export default App;

//!Adding Styles In React - 08/4/26
// import Inline from "./ReactStyles/Inline";
// import Global from "./ReactStyles/Global";
// import "./ReactStyles/External.css";
// import Footer from "./ReactStyles/Module Css/Footer";
// import Header from "./ReactStyles/Module Css/Header";
// import NavBar from "./ReactStyles/Module Css/NavBar";
// const App = () => {
//   return (
//     <>
//       {/* <Inline />
//       <Global /> */}
//       <NavBar />
//       <Header />
//       <Footer />
//     </>
//   )};
// export default App;

// import React from "react";
//!TailwindCss
// import Tailwind from "./Styles/Tailwind";
// @import "tailwindcss"; - In tailwind.css
//$ <!-- <link rel="stylesheet" href="./src/Styles/Tailwind.css" /> -->(In main.html)
// const App = () => {
//   return (
//     <div>
//       <Tailwind />
//     </div>
//   )};
// export default App;

//!controlled Forms - 14/04/26
// import ControlledForm from "./ControlledForms/ControlledForm";
// import SingleTypeControlledForm from "./ControlledForms/SingleTypeControlledForm";
// import RefExamples from "./RefHook/RefExamples";
// import ReactHookForm from "./ControlledForms/ReactHookForm";
// import ReactHookFormWithYup from "./ControlledForms/ReactHookFormWithYup";
// const App = () => {
//   return <ReactHookFormWithYup />;
// <ReactHookForm />;
// };
// <SingleTypeControlledForm />;
// <ControlledForm />;
// <RefExamples />

// export default App;

//!LifeCycle Methods - 20/04/26
// import Lifecycle from "./LifeCycle Methods/Lifecycle";
// import UseEffectHook from "./LifeCycle Methods/UseEffectHook";

// const App = () => {
//   return <UseEffectHook />;
//  <Lifecycle />;
// };

// export default App;

//!HOC - 22/04/26
// import User from "./Higher Order Component/User";
// import Trainer from "./Higher Order Component/Trainer";

// const App = () => {
//   return (
//     <>
//       <User />
//       <Trainer />
//     </>
//   );
// };

// export default App;

//!AXIOS
// import FetchData from "./AXIOS/fetchdata";

// const App = () => {
//   return <FetchData />;
// };

// export default App;
//!Portals/Modals -24/4/26
//@Portals are used for poppups where an overlay pages renders.
// import React from "react";
// import Portal from "./Portal/Portal";
// import Normal from "./Portal/Normal";
// const App = () => {
//   return <>
//   <Portal/>
//   <Normal/>
//   </>;
// };

// export default App;

//!PureComponent used for CBC - 25/4/26
// import React from "react";
// import PureComp from "./Purecomponents/PureComp";
// import NormalComp from "./Purecomponents/NormalComp";

// const App = () => {
//   return (
//     <>
//       <PureComp />
//       <NormalComp />
//     </>
//   );
// };

// export default App;

//!memo()
// import MemoComp from "./Memo/MemoComp";
// import NormalComp from "./Memo/NormalComp";
// import { useState } from "react";

// const App = () => {
//   let [state, setState] = useState({
//     name: "Pavan",
//   });
//   return (
//     <>
//       <MemoComp trainerName={state.name} />
//       <NormalComp trainerName={state.name} />
//       <button onClick={() => setState({ name: "Rahul" })}>Click</button>
//     </>
//   );
// };

// export default App;

//!useMemo(()=>{},[]) - used to memorize heavy calculations and load only when the function is executed.
// import React from "react";
// import MemoHook from "./UseMemo/MemoHook";

// const App = () => {
//   return (
//     <>
//       <MemoHook />
//     </>
//   );
// };

// export default App;

//!useCallback(fn,dpn) - 28/04/26
// import React, { useCallback, useState } from "react";
// import Title from "./useCallbackHook/Title";
// import Count from "./useCallbackHook/Count";
// import Button from "./useCallbackHook/Button";

// const App = () => {
//   let [age, setAge] = useState(25);
//   let [salary, setSalary] = useState(10000);
//   let handleAge =useCallback(() => {
//     setAge(age + 1);
//   },[age]);
//   let handleSalary = useCallback(() => {
//     setSalary(salary + 1000);
//   },[salary]);
//   return (
//     <div>
//       <Title />
//       <Count text="Age" count={age} />
//       <Button fun={handleAge}>Increment age</Button>
//       <Count text="Salary" count={salary} />
//       <Button fun={handleSalary}>Increment Salary</Button>
//     </div>
//   );
// };

// export default App;

//!Router(V6) - 29/04/26
import React from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Dom-Router/Home";
import Contact from "./Dom-Router/Contact";
import Services from "./Dom-Router/Services";
// import NavBar from "./Dom-Router/NavBar";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Dom-Router/Layout";
import Web from "./Dom-Router/Web";
import AppDev from "./Dom-Router/AppDev";
import Products from "./Dom-Router/Products";
const App = () => {
  //!ES7
  let routes = createBrowserRouter([
    {path: "/",element: <Layout />,
      children: [
        { path: "/", element: <Home /> },
        { path: "contact", element: <Contact /> },
        {path: "services",element: <Services />,
          children: [
            {path: "web",element: <Web />},
            {path: "appdev",element: <AppDev />},
          ]
        },
        {path: "products/:id",element:<Products />,
        }
      ]},
    { path: "*", element: <h1>Page Not Found!!!</h1> },
  ]);
  return (
    <div>
      <RouterProvider router={routes} />
    </div>
  )};
 // !ES6;
  //   <BrowserRouter><NavBar />
  //     <Routes>
  //       <Route path="/" element={<Home />} />
  //       <Route path="/contact" element={<Contact />} />
  //       <Route path="/services" element={<Services />} />
  //       <Route path="*" element={<h1>Page Not Found</h1>} /></Routes>
  //   </BrowserRouter>)
export default App;
