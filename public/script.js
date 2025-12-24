document.getElementById("getUserBtn").addEventListener("click", async () => {
  try {
    // ===== USER =====
    const userRes = await fetch("/api/user");
    const user = await userRes.json();
    if (user.error) throw "User API error";

    // ===== COUNTRY =====
    const countryRes = await fetch(
      `/api/country/${encodeURIComponent(user.country)}`
    );
    const country = await countryRes.json();
    if (country.error) throw "Country API error";

    // ===== EXCHANGE =====
    let exchangeHTML = "<p>Exchange rates unavailable</p>";
    try {
      const exchangeRes = await fetch(`/api/exchange/${country.currency}`);
      const exchange = await exchangeRes.json();

      if (!exchange.error) {
        exchangeHTML = `
          <h4>Exchange Rates</h4>
          <p>1 ${exchange.base} = ${exchange.USD} USD</p>
          <p>1 ${exchange.base} = ${exchange.KZT} KZT</p>
        `;
      }
    } catch (e) {
      console.warn("Exchange skipped");
    }

    // ===== NEWS =====
    let newsHTML = "<p>No news available</p>";
    try {
      const newsRes = await fetch(
        `/api/news/${encodeURIComponent(user.country)}`
      );
      const news = await newsRes.json();

      if (!news.error && news.length > 0) {
        newsHTML = `
          <h4>Top News</h4>
          ${news
            .map(
              (n) => `
            <div style="border-top:1px solid #ddd; padding:10px 0;">
              ${n.image ? `<img src="${n.image}" width="100">` : ""}
              <p><b>${n.title}</b></p>
              <p>${n.description || ""}</p>
              <a href="${n.url}" target="_blank">Read more</a>
            </div>
          `
            )
            .join("")}
        `;
      }
    } catch (e) {
      console.warn("News skipped");
    }

    // ===== RENDER =====
    document.getElementById("userCard").innerHTML = `
      <div style="border:1px solid #ccc; padding:15px; width:350px;">
        <img src="${user.picture}" width="100" />
        <h3>${user.firstName} ${user.lastName}</h3>

        <p><b>Gender:</b> ${user.gender}</p>
        <p><b>Age:</b> ${user.age}</p>
        <p><b>DOB:</b> ${new Date(user.dob).toDateString()}</p>
        <p><b>City:</b> ${user.city}</p>
        <p><b>Address:</b> ${user.address}</p>

        <hr />
        <h4>Country Info</h4>
        <img src="${country.flag}" width="80" />
        <p><b>Country:</b> ${country.name}</p>
        <p><b>Capital:</b> ${country.capital}</p>
        <p><b>Languages:</b> ${country.languages}</p>
        <p><b>Currency:</b> ${country.currency}</p>

        <hr />
        ${exchangeHTML}

        <hr />
        ${newsHTML}
      </div>
    `;
  } catch (err) {
    console.error(err);
    alert("Something went wrong. Check console.");
  }
});
