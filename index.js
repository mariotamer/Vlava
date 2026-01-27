var _service_content = `<div class="icon flex-shrink-0" data-aos="fade-up" data-aos-delay="100"><i class="bi bi-briefcase"></i></div>
            <div>
              <h4 class="title"><a href="service-details.html" class="stretched-link">Lorem Ipsum</a></h4>
              <p class="description">Voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident</p>
            </div>`;

fetch("https://api-1-kksi.onrender.com/services")
  .then(response => response.json())
  .then(services => {
    var services_row = document.getElementById("services_row");
    services.forEach((service) => {
      var _div = document.createElement("div");
      var _current_content = `<div class="icon flex-shrink-0" data-aos="fade-up" data-aos-delay="100"><i class="bi bi-briefcase"></i></div>
            <div>
              <h4 class="title"><a href="service-details.html" class="stretched-link">${service.title}</a></h4>
              <p class="description">${service.description}</p>
            </div>`;
      _div.innerHTML = _current_content;
      _div.className = "col-lg-4 col-md-6 service-item d-flex";
      services_row.appendChild(_div);
    });
  });
