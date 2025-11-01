var ballUpandDown = document.getElementById('ballUpandDown');

const Loader = () => {
  let ballUpandDown = document.getElementById('ballUpandDown');
  let container = document.getElementById('container');
  let profiles = document.getElementById('profiles');
  let ball = document.querySelectorAll('#ball');

  document.body.style.backgroundColor = '#333';

  setTimeout(() => {
    container.classList.add('add');
    ballUpandDown.classList.add('block');
    profiles.classList.add('adda');

    ball.forEach((e) => {
      e.classList.add('hide');
      document.body.style.backgroundColor = '#fff';
    });
    if(!ballUpandDown){
        console.log('access')
    }else{
        console.log('not access')
    }
  }, 900);
};

Loader();


const ani = () => {
  animate.forEach((e) => {
    e.classList.add('boxAdd');
    console.log('animate box');
  });
};



const getApi = async () => {
  const inputText = document.getElementById("inputText");
  const btn = document.getElementById("btn");
  const profiles = document.getElementById("profiles");

  let arry = [
    "https://api.github.com/users/sheikhdeveloper6talha",
    "https://api.github.com/users/ahmed123ya",
    "https://api.github.com/users/Masoodalamdeveloper",
    "https://api.github.com/users/HadiAli13713",
  ];

   const fetchProfiles = async () => {
    profiles.innerHTML = ""; 

    try {
      for (let i = 0; i < arry.length; i++) {
        const response = await fetch(arry[i]);
        const result = await response.json();
        if(result.login){
        
        const div = document.createElement("div");
        const img = document.createElement("img");
        const h3 = document.createElement("h3");
        const p = document.createElement("p");
        const a = document.createElement("a");
        
        img.src = result.avatar_url;
        img.alt = result.name || result.login;
        h3.textContent = result.name || result.login;
        p.textContent =
        result.bio ||
        "Aspiring Full Stack Developer | Learning Full Stack | Focused on scalable web apps.";
        
        a.href = result.html_url;
        a.textContent = "GitHub Profile";
        a.target = "_blank";
        
        
        div.appendChild(img);
        div.appendChild(h3);
        div.appendChild(p);
        div.appendChild(a);
        
        
        div.className = 'box';
        profiles.appendChild(div);
    }else{
        profiles.innerHTML = 'data NOt Found'
    }
      }

      
      animate = document.querySelectorAll('.box');
      ani(); 
    } catch (error) {
      console.error("Error fetching data:", );
    }
  };

  
  btn.addEventListener("click", async () => {
    const valueText = inputText.value.trim();
    if (valueText) {
      arry = [`https://api.github.com/users/${valueText}`]; 
      await fetchProfiles();
    } else {
      alert("Please enter a GitHub username");
    }
  });

  fetchProfiles();
};

getApi();