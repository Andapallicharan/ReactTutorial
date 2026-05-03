const Inline = () => {
  let InternalCSS = {
    color: "yellow",
    backgroundColor: "green",
    padding: "10px 20px",
  };
  return (
    <div>
      <h1
        style={{ color: "red", backgroundColor: "green", textAlign: "center" }}
      >
        Inline Css bg
      </h1>
      <p style={InternalCSS}>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Beatae
        aspernatur porro cum repudiandae officiis assumenda similique veritatis
        dolorum iste corrupti et nostrum, omnis aspernatur quas eos molestiae
        cum! Reiciendis, ex. Blanditiis accusamus autem sit numquam?Aut, in at,
        illo rerum excepturi, unde quibusdam hic eum fuga voluptatem beatae
        ipsum sit porro labore maiores obcaecati magnam atque pariatur accusamus
        animi eaque cum sapiente. Cupiditate, soluta omnis?Voluptates quam
        recusandae corrupti aspernatur neque eum eligendi esse eius natus cumque
        dicta asperiores, reprehenderit eveniet quidem explicabo expedita
        accusamus. Rem aut iure voluptatum est velit numquam itaque quam nam?
      </p>
      <button>Click</button>
    </div>
  );
};

export default Inline;
