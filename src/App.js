import React from "react";

function App() {
  return (
    <div style={styles.body}>
      
      {/* Header */}
      <header style={styles.header}>
        <h2>DAIRY MILK</h2>
        <nav>
          <a href="#" style={styles.navLink}>Home</a>
          <a href="#" style={styles.navLink}>About</a>
          <a href="#" style={styles.navLink}>Products</a>
          <a href="#" style={styles.navLink}>Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>A TASTE OF JOY 🍫</h1>
        <p>Experience the rich and creamy taste of Dairy Milk chocolate.</p>
        <a href="#" style={styles.button}>BUY NOW</a>
      </section>

      {/* About Section */}
      <section style={styles.section}>
        <h2>ABOUT DAIRY MILK</h2>
        <p>
          Made with rich cocoa and fresh milk, Dairy Milk brings happiness in
          every bite. Perfect for celebrations, sharing, and gifting.
        </p>
      </section>

      {/* Best Seller Section */}
      <section style={styles.section}>
        <h2>OUR BEST SELLER</h2>
        <img
          src="dairymilk.png"
          alt="Dairy Milk Chocolate"
          style={styles.productImg}
        />
        <p>Classy creamy milk cocoa powder chocolate</p>
      </section>

      {/* Offer Section */}
      <section style={styles.section}>
        <h2>Special Offer 🎉🥳</h2>
        <p>Buy 3 Get 2 Free – Limited time only!</p>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>2026 Dairy Milk advertisement website | Made for educational purpose</p>
      </footer>

    </div>
  );
}

const styles = {
  body: {
    margin: 0,
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#4b0082",
    color: "white",
    textAlign: "center",
    minHeight: "100vh"
  },
  header: {
    backgroundColor: "#3a0066",
    padding: "20px"
  },
  navLink: {
    color: "white",
    textDecoration: "none",
    margin: "15px",
    fontWeight: "bold"
  },
  hero: {
    padding: "50px 20px"
  },
  heroTitle: {
    fontSize: "50px"
  },
  button: {
    backgroundColor: "gold",
    color: "black",
    padding: "15px 25px",
    textDecoration: "none",
    fontWeight: "bold",
    borderRadius: "5px",
    display: "inline-block",
    marginTop: "20px"
  },
  section: {
    padding: "50px 20px"
  },
  productImg: {
    width: "250px"
  },
  footer: {
    backgroundColor: "#3a0066",
    padding: "20px"
  }
};

export default App;