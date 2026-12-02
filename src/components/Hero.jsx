import { useState } from "react";
  function Hero( { onSearch}) {
    const [searchMeal, setSearchMeal] =
    useState("");
    const handleSearch = () => {
        if (searchMeal.trim() != "") {
        onSearch(searchMeal);
        }
    };

    return (
        <main className="main">
            <section className="hero" id="hero">
                <p className="eyebrow">Discover.Cook.Enjoy</p>
      <h1>Delicious <span className="highlight">Recipes</span> at Your Fingertips</h1>
      <p>Explore a world of tasty meals, find your favorite recipes, and cook like pro with Foodie.</p>
      <div className="search-box">
      <input type="text" id="search-for-a-meal" placeholder="Search for a meal... (e.g pasta, chicken)"
      value={searchMeal} 
      onChange={(e) => setSearchMeal(e.target.value)}
      />
      <button className="search" onClick={handleSearch}>Search</button>
      </div>
            </section>
            <section className="feature-section">
                <div className="benefit-icons">
                    <i className="fas fa-hat-chef"></i>
                    <h4>Thousandas of Recipes</h4>
                    <hr />
                    <i className="fas fa-lightning-bolt"></i>
                        <h4>Easy & Quick Meals</h4>
                        <hr />
                        <i className="fas fa-heart">
                        </i>
                        <h4>Healthy Options</h4>
                        <hr />
                        <i className="fas fa-star"></i>
                        <h4>Trusted Food Ideas</h4>
                </div>
            </section>
        </main>
    
    );
}
export default Hero;