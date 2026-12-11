import Products from '../components/Products'
function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">THE ART OF GREAT COFFEE</p>
          <h1>Discover the world, one cup at a time.</h1>
          <p className="hero-description">
            From the highlands of Kenya to the coffee farms of Colombia,
            discover exceptional coffee carefully selected for every cup.
          </p>
        </div>
      </section>

      <section className="intro">
        <p className="eyebrow">WELCOME TO AURELIA</p>
        <h2>More than coffee. It's an experience.</h2>
        <p>
          We bring together distinctive coffees from across the world,
          celebrating the farmers, regions and traditions behind every bean.
        </p>
      </section>

      <Products />
    </>
  )
}

export default Home