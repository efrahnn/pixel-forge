import Hero from "../../components/Hero/Hero";
import Categories from "../../components/Categories/Categories";
import Products from "../../components/Products/Products";
import Offers from "../../components/Offers/Offers";
import NewReleases from "../../components/NewReleases/NewReleases";
import Brands from "../../components/Brands/Brands";
import Newsletter from "../../components/Newsletter/Newsletter";
import MostPopular from "../../components/MostPopular/MostPopular";
import decorImg1 from "../../assets/images/shapesBackground.png";
import decorImg2 from "../../assets/images/controllerXboxBackground.png";


function Home() {
  return (
    <>
<div className="bg-decoration bg-decoration-1">
  <img src={decorImg1} alt="" />
</div>
<div className="bg-decoration bg-decoration-2">
  <img src={decorImg2} alt="" />
</div>
      <Hero />
      <Categories />
      <Products />
      <Offers />
      <NewReleases />
      <Brands />
      <MostPopular/>
      <Newsletter />
    </>
  );
}

export default Home;