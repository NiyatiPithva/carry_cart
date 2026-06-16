import "./HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero">
      {/* Left — editorial text panel */}
      <div className="leftSide fade-in">
        <div className="season_head">
          <span>new season - 2026</span>
        </div>
        <div className="main_head">
          <div>
            <span>Bags that</span>
          </div>
          <div className="sub_main_head">
            <span>carry your</span>
          </div>
          <div>
            <span>story.</span>
          </div>
        </div>
        <div className="sub_head">
          <span>
            Handpicked leather goods and everyday totes crafted for people
            on the move. Built to last, styled to stand out.
          </span>
        </div>
        <div className="hero_actions">
          <button className="shop_now_btn">shop now</button>
          <button className="collections_btn">view collections</button>
        </div>
        <div className="advertise">
          <div className="styles">
            <span className="upper">200+</span>
            <span className="lower">styles</span>
          </div>
          <div className="stick" />
          <div className="styles">
            <span className="upper">
              4.9<i className="icon fa-solid fa-star"></i>
            </span>
            <span className="lower">avg rating</span>
          </div>
          <div className="stick" />
          <div className="styles">
            <span className="upper">50+</span>
            <span className="lower">happy customers</span>
          </div>
        </div>
      </div>

      {/* Right — visual panel */}
      <div className="rightSide">
        {/* Floating free-shipping badge — top left */}
        <div className="right_badge right_badge--shipping">
          <i className="fa-solid fa-truck-fast badge_icon"></i>
          <div className="badge_text">
            <span className="badge_title">Free Shipping</span>
            <span className="badge_sub">On orders over ₹999</span>
          </div>
        </div>

        {/* Product image card */}
        <div className="product_card">
          <div className="product_img_wrap">
            <img
              src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700&q=80"
              alt="Featured leather bag"
              className="product_img"
            />
            {/* Wishlist button */}
            <button className="wishlist_btn" aria-label="Add to wishlist">
              <i className="fa-regular fa-heart"></i>
            </button>
          </div>

          {/* Price tag inside card */}
          <div className="product_info">
            <div className="product_meta">
              <span className="product_label">
                <i className="fa-solid fa-fire-flame-curved"></i>&nbsp;Bestseller
              </span>
              <span className="product_rating">
                <i className="fa-solid fa-star"></i> 4.9
              </span>
            </div>
            <div className="product_price_row">
              <span className="product_price">₹2,499</span>
              <span className="product_price_old">₹3,299</span>
            </div>
          </div>
        </div>

        {/* Floating review card — bottom right */}
        <div className="right_badge right_badge--review">
          <img
            src="https://i.pravatar.cc/36?img=47"
            alt="reviewer"
            className="review_avatar"
          />
          <div className="badge_text">
            <span className="badge_title">
              <i className="fa-solid fa-star review_star"></i>
              <i className="fa-solid fa-star review_star"></i>
              <i className="fa-solid fa-star review_star"></i>
              <i className="fa-solid fa-star review_star"></i>
              <i className="fa-solid fa-star review_star"></i>
            </span>
            <span className="badge_sub">"Quality that speaks for itself!"</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
