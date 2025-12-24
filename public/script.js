document.getElementById("getUserBtn").addEventListener("click", async () => {
  try {
    // USER
    const userRes = await fetch("/api/user");
    const user = await userRes.json();

    console.log("USER:", user);

    if (user.error) {
      alert("User API error");
      return;
    }

    // COUNTRY
    const countryRes = await fetch(
      `/api/country/${encodeURIComponent(user.country)}`
    );
    const country = await countryRes.json();

    console.log("COUNTRY:", country);

    if (country.error) {
      alert("Country API error");
      return;
    }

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
      </div>
    `;
  } catch (err) {
    console.error(err);
    alert("Something went wrong");
  }
});
