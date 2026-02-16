const main = document.getElementById("main");
const generate = async () => {
    const res = await fetch("projects.json");
    if (!res) {
        main.innerHTML = "Failed to fetch projects.";
        return;
    }

    const projects = await res.json();
    if (!projects) {
        main.innerHTML = "Projects data is corrupt.";
        return;
    }
    
    main.innerHTML = "";
    for (let p of projects) {
        if (!p.active) { continue; }
        const f = create_frame(p);

        main.appendChild(f);
    }
}


const create_frame = project => {
    const container = document.createElement("li");
    const title = document.createElement("h2");
    const desc = document.createElement("p");
    const link = document.createElement("a");

    title.innerHTML = project.title;
    desc.innerHTML = project.desc;
    link.innerHTML = project.link_text;
    link.href = project.link;

    container.appendChild(title);
    container.appendChild(desc);
    container.appendChild(link);

    return container;
}

generate();