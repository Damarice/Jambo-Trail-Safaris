(function (document) {
  "use strict";

  window.Tawk_API = window.Tawk_API || {};
  window.Tawk_API.onLoad = function () {
    if (typeof window.Tawk_API.hideWidget === "function") {
      window.Tawk_API.hideWidget();
    }
  };
  window.Tawk_API.onChatMinimized = function () {
    if (typeof window.Tawk_API.hideWidget === "function") {
      window.Tawk_API.hideWidget();
    }
  };

  function labelTawkFrame(node) {
    if (node.nodeType !== 1) {
      return;
    }

    if (node.matches('iframe[title="Chat widget"]')) {
      node.title = "Talk to us";
    }

    node.querySelectorAll('iframe[title="Chat widget"]').forEach(function (frame) {
      frame.title = "Talk to us";
    });
  }

  var tawkFrameObserver = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      if (mutation.type === "attributes") {
        labelTawkFrame(mutation.target);
      } else {
        mutation.addedNodes.forEach(labelTawkFrame);
      }
    });
  });
  tawkFrameObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["title"],
    childList: true,
    subtree: true
  });
  document.querySelectorAll('iframe[title="Chat widget"]').forEach(labelTawkFrame);

  function labelChatButtons() {
    document.querySelectorAll("#open-tawk-chat").forEach(function (button) {
      button.title = "Talk to us";
      button.setAttribute("aria-label", "Talk to us");
    });
  }
  labelChatButtons();
  document.addEventListener("DOMContentLoaded", labelChatButtons, { once: true });
  document.addEventListener("click", function (event) {
    if (!(event.target instanceof Element) || !event.target.closest("#open-tawk-chat")) {
      return;
    }

    if (typeof window.Tawk_API.showWidget === "function") {
      window.Tawk_API.showWidget();
    }
  }, true);

  var mount = document.querySelector("[data-jts-site-footer]");
  if (!mount) {
    throw new Error("Missing shared site footer mount point.");
  }

  mount.outerHTML = `
    <footer class="vs-footer-style1 jts-footer-clean" data-bg-src="./assets/img/footer/footer-style1-bg.jpg">
      <div class="footer-top space-top">
        <div class="container">
          <div class="row gx-4">
            <div class="col-12">
              <div class="footer-cta bg-third-theme-color fade-anim" data-bg-src="./assets/img/footer/footer-cta-bg.png">
                <div class="row g-4 align-items-center">
                  <div class="col-lg-8">
                    <div class="cta-contact-items">
                      <div class="contact-item">
                        <span class="icon"><i class="fa-solid fa-location-dot"></i></span>
                        <div class="info">
                          <h5 class="info-title text-white-color">Location</h5>
                          <p data-jts-text="site.addressLine"></p>
                        </div>
                      </div>
                      <div class="contact-item">
                        <span class="icon"><i class="fa-solid fa-phone"></i></span>
                        <div class="info">
                          <h5 class="info-title text-white-color">Contact Us</h5>
                          <p>
                            <a data-jts-href="mailto:site.email" data-jts-text="site.email"></a>
                            <a data-jts-href="tel:site.whatsapp" data-jts-text="site.phone"></a>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="col-lg-4 d-flex justify-content-center justify-content-lg-end btn-trigger btn-bounce">
                    <a href="/contact" class="vs-btn style6"><span>Plan my safari</span></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="footer-center space-extra">
        <div class="container">
          <div class="row gx-4 gy-4 gx-xl-2 justify-content-between">
            <div class="col-md-6 col-lg-4 col-xl-4">
              <div class="footer-widgets">
                <a href="/" class="logo">
                  <img src="assets/img/logo-light.png" alt="Jambo Trail Safaris">
                </a>
                <div class="social-media">
                  <ul class="custom-ul">
                    <li><a href="https://www.facebook.com/" data-pending="social" title="Facebook link coming soon" target="_blank" rel="noopener"><i class="fa-brands fa-facebook-f"></i></a></li>
                    <li><a href="https://x.com/" data-pending="social" title="X link coming soon" target="_blank" rel="noopener"><i class="fa-brands fa-x-twitter"></i></a></li>
                    <li><a href="https://www.instagram.com/" data-pending="social" title="Instagram link coming soon" target="_blank" rel="noopener"><i class="fa-brands fa-instagram"></i></a></li>
                    <li><a href="https://www.youtube.com/" data-pending="social" title="YouTube link coming soon" target="_blank" rel="noopener"><i class="fa-brands fa-youtube"></i></a></li>
                  </ul>
                </div>
                <p class="mt-4 mb-3 text-color-5">
                  Customized travel solutions across Kenya and East Africa. Seamless, memorable experiences for every traveller. Join our list for offers.
                </p>
                <div class="newsletter">
                  <form action="/" class="w100" data-pending="newsletter">
                    <input type="email" class="form-control" placeholder="Enter Email Address">
                    <button type="submit" class="text-uppercase text-color-5">
                      <i class="fa-solid fa-angles-right"></i>
                      <span>Subscribe</span>
                    </button>
                  </form>
                  <small class="text-muted d-block mt-1" style="font-size:0.75rem; opacity:.7;">Newsletter integration coming soon.</small>
                </div>
              </div>
            </div>
            <div class="col-lg-5 col-xl-4 order-md-3 order-lg-2">
              <div class="footer-widgets">
                <h5 class="widgets-title text-white-color text-capitalize">Explore</h5>
                <div class="row gx-xl-2 g-2">
                  <div class="col-md-6">
                    <div class="footer-links">
                      <ul class="custom-ul">
                        <li><a href="/tours"><i class="fa-solid fa-angles-right"></i> Tour Packages</a></li>
                        <li><a href="/about"><i class="fa-solid fa-angles-right"></i> About Us</a></li>
                        <li><a href="/contact"><i class="fa-solid fa-angles-right"></i> Contact Us</a></li>
                        <li><a href="/contact"><i class="fa-solid fa-angles-right"></i> Group &amp; Corporate Trips</a></li>
                        <li><a href="/blog"><i class="fa-solid fa-angles-right"></i> Travel Journal</a></li>
                      </ul>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="footer-links">
                      <ul class="custom-ul">
                        <li><a href="/destination-details?destination=maasai-mara"><i class="fa-solid fa-angles-right"></i> Maasai Mara Safaris</a></li>
                        <li><a href="/destination-details?destination=diani-beach"><i class="fa-solid fa-angles-right"></i> Diani &amp; Coast Holidays</a></li>
                        <li><a href="/tours"><i class="fa-solid fa-angles-right"></i> Day Trips from Nairobi</a></li>
                        <li><a href="/destination-details?package=dubai-low-season-5d"><i class="fa-solid fa-angles-right"></i> International Packages</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="col-md-6 col-lg-3 col-xl-3 order-md-2 order-lg-3">
              <div class="footer-widgets">
                <h5 class="widgets-title text-white-color text-capitalize">Instagram</h5>
                <div class="instagram">
                  <a href="https://www.instagram.com/" data-pending="social" target="_blank" rel="noopener"><img src="assets/img/jts/group-departure.jpg" alt="Departure day" class="w-100"></a>
                  <a href="https://www.instagram.com/" data-pending="social" target="_blank" rel="noopener"><img src="assets/img/jts/group-friends.jpg" alt="Travellers on tour" class="w-100"></a>
                  <a href="https://www.instagram.com/" data-pending="social" target="_blank" rel="noopener"><img src="assets/img/jts/tour-buses.jpg" alt="Our tour fleet" class="w-100"></a>
                  <a href="https://www.instagram.com/" data-pending="social" target="_blank" rel="noopener"><img src="assets/img/jts/quad-bikes.jpg" alt="Quad biking near Naivasha" class="w-100"></a>
                  <a href="https://www.instagram.com/" data-pending="social" target="_blank" rel="noopener"><img src="assets/img/jts/horse-riding.jpg" alt="Horse riding at Naivasha" class="w-100"></a>
                  <a href="https://www.instagram.com/" data-pending="social" target="_blank" rel="noopener"><img src="assets/img/jts/wildebeest-migration.jpg" alt="The Great Migration" class="w-100"></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="footer-bottom jts-footer-bar">
        <div class="container">
          <div class="row">
            <div class="col-md-6 order-2 order-md-1">
              <p class="footer-copyright text-center text-md-start">
                &copy; <span class="current-year"></span>
                <a href="/" title="Jambo Trail Safaris" class="text-theme-color">Jambo Trail Safaris</a>, All Rights Reserved.
              </p>
            </div>
            <div class="col-md-6 order-1 order-md-2">
              <div class="footer-menu">
                <ul class="custom-ul justify-content-center justify-content-md-end">
                  <li><a href="/about">About Us</a></li>
                  <li><a href="/faq">FAQ</a></li>
                  <li><a href="/tours">Tours</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>`;
})(document);
