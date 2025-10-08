const setStyle = (element, styling) => {
	const seperateString = (styling) => {
		return styling.split(", ");
	};
	const mergeString = (styling) => {
		return styling.join("; ");
	};
	const styleString = mergeString(seperateString(styling));
	element.setAttribute("style", styleString);
};

//Header
const header = document.createElement("header");
setStyle(
	header,
	"background-color: #fff, box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1), padding: 1rem 0"
);
document.body.appendChild(header);

const nav = document.createElement("nav");
setStyle(
	nav,
	"display: flex, justify-content: space-between, align-items: center, max-width: 1200px, margin: 0 auto, padding: 0 1rem"
);
header.appendChild(nav);

const logo = document.createElement("a");
logo.href = "#";
logo.className = "logo";
logo.innerText = "Coffee Shop";
setStyle(
	logo,
	"font-size: 1.5rem, font-weight: bold, color: #333, text-decoration: none"
);
nav.appendChild(logo);

const navList = document.createElement("ul");
navList.className = "nav-list";
nav.appendChild(navList);
setStyle(navList, "display: flex; list-style: none;");

const navItems = ["Home", "Menu", "About", "Contact"];
navItems.forEach((item) => {
	const navItem = document.createElement("li");
	navItem.className = "nav-item";
	setStyle(navItem, "margin-left: 1.5rem;");

	const navLink = document.createElement("a");
	navLink.href = "#";
	navLink.innerText = item;
	setStyle(navLink, "text-decoration: none, color: #333, font-weight: bold");

	navItem.appendChild(navLink);
	navList.appendChild(navItem);
});

//Hero-Section
const heroSection = document.createElement("section");
heroSection.className = "hero";
setStyle(
	heroSection,
	'height: 560px, background: url("https://images.pexels.com/photos/2907301/pexels-photo-2907301.jpeg?auto=compress&cs=tinysrgb&w=640&h=853&dpr=1") no-repeat center center/cover, color: #fff'
);
document.body.appendChild(heroSection);

const heroContent = document.createElement("div");
heroContent.className = "hero-content";
setStyle(
	heroContent,
	"max-width: 600px, height: 100%, display: flex, flex-direction: column, justify-content: space-around, align-items: center, text-align: center"
);
heroSection.appendChild(heroContent);

const headline1 = document.createElement("h1");
headline1.innerText = "Welcome to our Coffee Shop";
setStyle(headline1, "font-size: 2.5rem, margin-bottom: 1rem");
heroContent.appendChild(headline1);

const heroParagraph = document.createElement("p");
heroParagraph.innerText = "Enjoy the best coffee in town.";
setStyle(heroParagraph, "font-size: 1.2rem, margin-bottom: 2rem");
heroContent.appendChild(heroParagraph);

const ctaButton = document.createElement("a");
ctaButton.href = "#";
ctaButton.className = "btn";
ctaButton.innerText = "Explore Our Menu";
setStyle(
	ctaButton,
	"background-color: #333, color: #fff, padding: 0.75rem 1.5rem, text-decoration: none, border-radius: 5px, transition: background-color 0.3s ease"
);
heroContent.appendChild(ctaButton);

ctaButton.addEventListener("mouseover", () => {
	ctaButton.style.backgroundColor = "#555";
});
ctaButton.addEventListener("mouseout", () => {
	ctaButton.style.backgroundColor = "#333";
});

//Footer
const footer = document.createElement("footer");
footer.className = "footer";
const footerText = document.createElement("p");
footerText.innerText = "© 2024 Coffee Shop. All rights reserved.";
setStyle(
	footer,
	"background-color: #333, color: #fff, text-align: center, padding: 1rem 0, margin-top: auto"
);
setStyle(footerText, "color: #777, font-size: 0.9rem");
footer.appendChild(footerText);
document.body.appendChild(footer);
