fetch('data.json')
  .then(r => r.json())
  .then(d => {
    document.getElementById('name').textContent = d.name;
    document.getElementById('subtitle').textContent = d.title;
    document.getElementById('location').textContent = d.location;
    document.getElementById('phone').textContent = d.phone;
    document.getElementById('email').textContent = d.email;
    document.getElementById('facebook').href = d.facebook;
    document.getElementById('github').href = d.github;
    document.getElementById('about-text').textContent = d.about;

    const tech = document.getElementById('tech-grid');
    tech.innerHTML = "";
    d.tech.forEach(t=>{
      tech.innerHTML += `<div class='tech-block'><h4>${t.title}</h4><p>${t.items.join(', ')}</p></div>`;
    });

    const skills = document.getElementById('skills-list');
    skills.innerHTML = "";
    d.skills.forEach(s=>{
      skills.innerHTML += `<div><h4>${s.title}</h4><ul>${s.items.map(i=>`<li>${i}</li>`).join('')}</ul></div>`;
    });

    const exp = document.getElementById('experience-list');
    exp.innerHTML = "";
    d.experience.forEach(e=>{
      exp.innerHTML += `<div><h4>${e.role} — ${e.company} (${e.years})</h4><p>${e.description}</p></div>`;
    });

    const edu = document.getElementById('education-list');
    edu.innerHTML = "";
    d.education.forEach(e=>{
      edu.innerHTML += `<div><strong>${e.degree}</strong> — ${e.place} (${e.year})</div>`;
    });

    const ach = document.getElementById('achievements-list');
    ach.innerHTML = d.achievements.map(a=>`<div>• ${a}</div>`).join('');
  });
