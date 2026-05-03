import React from "react";
const Tailwind = () => {
  return (
    <nav className="flex bg-red-200 p-6 border-2 border-dotted ">
      <aside className="basis-[20%] ">TailwindCSS</aside>
      <aside className="basis-[80%] flex justify-evenly ">
        <a href="#" className="text-green">Home</a>
        <a href="#">Contact</a>
        <a href="#">Menu</a>
      </aside>
    </nav>
  )};
export default Tailwind;
