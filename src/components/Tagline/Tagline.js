import './Tagline.css';

const bannerDesktop = `${process.env.PUBLIC_URL}/images/Img-banner-scaled.jpg`;
const bannerMobile = `${process.env.PUBLIC_URL}/images/Img-banner-mobile.jpg`;

function Tagline() {
  return (
    <>
      <section className="tagline">
        <div className="container tagline__container">
          <div className="tagline__inner tagline__inner--desktop">
            <div className="tagline__line-col">
              <div className="tagline__line" />
            </div>
            <h2 className="tagline__text">ethical, fair, and unwavering.</h2>
            <div className="tagline__vine-col">
              <img src="/images/vine-img.svg" alt="" className="tagline__vine" width="168" height="126" />
            </div>
          </div>
          <div className="tagline__inner tagline__inner--mobile">
            <div className="tagline__vine-col">
              <img src="/images/vine-img.svg" alt="" className="tagline__vine" width="168" height="126" />
            </div>
            <h2 className="tagline__text">ethical, fair, and unwavering.</h2>
            <div className="tagline__line-col">
              <div className="tagline__line" />
            </div>
          </div>
        </div>
      </section>
      <div
        className="tagline-banner"
        style={{
          '--banner-desktop': `url(${bannerDesktop})`,
          '--banner-mobile': `url(${bannerMobile})`,
        }}
        aria-hidden="true"
      />
    </>
  );
}

export default Tagline;
