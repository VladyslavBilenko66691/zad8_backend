fetch('data.json')
  .then(res => res.json())
  .then(data => {

    document.getElementById('name').textContent =
      data.name;

    document.getElementById('location').textContent =
      data.location;

    document.getElementById('phone').innerHTML =
      `📞 <a href="tel:${data.phone}" style="color:white;">${data.phone}</a>`;

    document.getElementById('email').innerHTML =
      `✉️ <a href="mailto:${data.email}" style="color:white;">${data.email}</a>`;

    const skills = document.getElementById('skills');

    data.skills.forEach(skill => {

      const li = document.createElement('li');

      li.textContent = skill;

      skills.appendChild(li);

    });

    const languages = document.getElementById('languages');

    data.languages.forEach(lang => {

      const li = document.createElement('li');

      li.textContent = lang;

      languages.appendChild(li);

    });

    const links = document.getElementById('links');

    data.links.forEach(link => {

      const li = document.createElement('li');

      li.innerHTML =
        `<a href="${link.href}" target="_blank" style="color:white;">${link.text}</a>`;

      links.appendChild(li);

    });

    document.getElementById('about').textContent =
      data.about;

    const expDiv = document.getElementById('experience');

    data.experience.forEach(job => {

      const article = document.createElement('article');

      article.innerHTML = `
        <strong>${job.title}</strong><br>
        ${job.company}<br>
        ${job.years}

        <ul>
          ${job.duties.map(d => `<li>${d}</li>`).join('')}
        </ul>
      `;

      expDiv.appendChild(article);

    });

    const edu = data.education;

    document.getElementById('education').innerHTML = `
      <p>
        <strong>${edu.school}</strong><br>

        Kierunek: ${edu.field}<br>

        ${edu.years}
      </p>
    `;

    const projects = document.getElementById('projects');

    data.projects.forEach(prj => {

      const li = document.createElement('li');

      li.textContent = prj;

      projects.appendChild(li);

    });

  })

  .catch(err =>
    console.error('Błąd wczytywania danych:', err)
  );