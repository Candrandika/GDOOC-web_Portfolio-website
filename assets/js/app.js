const BASE_ASSETS_URL = "https://www.candrandika.my.id"

document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop();

    if (currentPage === 'about.html' || currentPage === '') {
        populateStats();
        populateTechStack();
    }
    if (currentPage === 'contact.html') {
        populateContacts();
    }
    if (currentPage === 'education.html') {
        populateEducation();
    }
    if (currentPage === 'projects.html') {
        populateProjects();
    }
    if (currentPage === 'experience.html') {
        populateExperience();
    }
    if (currentPage === 'awards.html') {
        populateAwards();
    }
});

function populateStats() {
    const statsContainer = document.getElementById('stats-container');
    if (statsContainer) {
        STATS.forEach(stat => {
            const statCard = document.createElement('div');
            statCard.className = 'stat-card';
            statCard.innerHTML = `
                <h3>${stat.total}</h3>
                <p>${stat.title}</p>
            `;
            statsContainer.appendChild(statCard);
        });
    }
}

function populateTechStack() {
    const techSlider = document.getElementById('tech-slider');
    if (techSlider) {
        const sliderTrack = document.createElement('div');
        sliderTrack.className = 'slider-track';
        
        // Duplicate for seamless loop
        const extendedTech = [...TECH_STACKS, ...TECH_STACKS];

        extendedTech.forEach(tech => {
            const techUrl = tech.icon.startsWith("http") ? tech.icon : BASE_ASSETS_URL + tech.icon;
            const techCard = document.createElement('div');
            techCard.className = 'tech-card';
            techCard.innerHTML = `
                <img src="${techUrl}" alt="${tech.title}">
                <p>${tech.title}</p>
            `;
            sliderTrack.appendChild(techCard);
        });
        techSlider.appendChild(sliderTrack);
    }
}

function populateContacts() {
    const contactContainer = document.getElementById('contact-container');
    if (contactContainer) {
        CONTACTS.forEach(contact => {
            const contactCard = document.createElement('a');
            contactCard.className = 'contact-card bg-light hoverable';
            contactCard.href = contact.url;
            contactCard.target = "_blank";
            contactCard.innerHTML = `
                <div class="flex">
                    <img src="${contact.icon}" alt="${contact.name}" width="24" height="24">
                    <div class="text-dark">${contact.name}</div>
                </div>
                <div class="fw-bold text-primary">${contact.value}</div>
            `;
            contactContainer.appendChild(contactCard);
        });
    }
}

function populateEducation() {
    const educationTimeline = document.getElementById('education-timeline');
    if (educationTimeline) {
        EDUCATION.forEach(edu => {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            timelineItem.innerHTML = `
                <div class="timeline-content">
                    <h3>${edu.school}</h3>
                    <p><strong>${edu.degree}</strong></p>
                    <p>${edu.year}</p>
                    <p>${edu.description}</p>
                </div>
            `;
            educationTimeline.appendChild(timelineItem);
        });
    }
}

function populateProjects() {
    const projectsContainer = document.getElementById('projects-container');
    if (projectsContainer) {
        PROJECTS.forEach(project => {
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card';
            
            const technologies = project.technologies.map(tech => `<span class="tech-badge">${tech}</span>`).join('');
            const links = project.links.map(link => `<a href="${link.url}" target="_blank"><img src="${link.title == 'Github' ? "https://www.svgrepo.com/show/439171/github.svg" : "https://www.svgrepo.com/show/521261/web.svg"}" alt="${link.title}" width="24" height="24" /></a>`).join('');

            projectCard.innerHTML = `
                <img src="${BASE_ASSETS_URL+project.image}" alt="${project.title}">
                <div class="project-card-content">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="tech-badges">${technologies}</div>
                    <hr />
                    <div class="project-links">${links}</div>
                </div>
            `;
            projectsContainer.appendChild(projectCard);
        });
    }
}

function populateExperience() {
    const experienceTimeline = document.getElementById('experience-timeline');
    if (experienceTimeline) {
        EXPERIENCES.forEach(exp => {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            
            const technologies = exp.technologies.map(tech => `<span class="tech-badge">${tech}</span>`).join('');
            const tasks = exp.tasks.map(task => `<li>${task}</li>`).join('');

            timelineItem.innerHTML = `
                <div class="timeline-content">
                    <h3>${exp.position}</h3>
                    <p><strong>${exp.company}</strong> | ${exp.year}</p>
                    <ul>${tasks}</ul>
                    <div class="tech-badges">${technologies}</div>
                </div>
            `;
            experienceTimeline.appendChild(timelineItem);
        });
    }
}

function populateAwards() {
    const awardsContainer = document.getElementById('awards-container');
    if (awardsContainer) {
        AWARDS.forEach(award => {
            const awardCard = document.createElement('div');
            awardCard.className = 'award-card';
            awardCard.innerHTML = `
                <img src="${BASE_ASSETS_URL+award.img}" alt="${award.title}">
                <div class="award-card-content">
                    <h3>${award.title}</h3>
                </div>
            `;
            awardsContainer.appendChild(awardCard);
        });
    }
}
