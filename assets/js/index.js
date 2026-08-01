// To Make page Dark mode Or Light Mode

var buttonTheme = document.getElementById("theme-toggle-button");
var htmlTag = document.documentElement;
buttonTheme.addEventListener("click",function(){
    htmlTag.classList.toggle("dark");
})

// Active Links
var links = document.getElementsByTagName("a");
for (var i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function () {
        for(var j = 0; j < links.length; j++){
            links[j].classList.remove("active");
        }
    this.classList.add("active");
    });
}

// Active Links with scrollspy
var sections = document.querySelectorAll("section");
window.addEventListener("scroll",function(){
    var currentSectionId="";
    for(var i =0 ; i< sections.length ; i++){
        var sectionOffset = sections[i].offsetTop;
        if(window.scrollY >= sectionOffset - 100){
            currentSectionId = sections[i].getAttribute("id");
        }
    }
    for(var j =0 ; j< links.length ; j++){
        links[j].classList.remove("active")
        if(links[j].getAttribute("href")=== "#" + currentSectionId){
            links[j].classList.add("active")
        }
    }
})

// rocket button in bottom & left From screen
var button = document.getElementById("scroll-to-top")
// this event to make the button visible or not
window.addEventListener("scroll",function(){
    if (window.scrollY >= 600){
        button.classList.replace("invisible","visible")
        button.classList.replace("opacity-0","opacity-100")
    }
    else{
        button.classList.replace("visible","invisible")
        button.classList.replace("opacity-100","opacity-0")
    }
})
// this event to return to the top of browser
button.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })
    button.classList.replace("visible","invisible")
    button.classList.replace("opacity-100","opacity-0")
})

// Nav & Tabs
var portfolioItem = document.querySelectorAll(".portfolio-item")
var navButtons = document.querySelectorAll(".portfolio-filter");
for (var x = 0; x < navButtons.length; x++) {
    navButtons[x].addEventListener("click", function () {
        for (var y = 0; y < navButtons.length; y++) {
            navButtons[y].classList.add(
                "portfolio-filter",
                "px-8",
                "py-3",
                "rounded-xl",
                "bg-white",
                "dark:bg-slate-800",
                "text-slate-600",
                "dark:text-slate-300",
                "font-bold",
                "hover:bg-slate-100",
                "dark:hover:bg-slate-700",
                "border",
                "border-slate-300",
                "dark:border-slate-700"
            )
            navButtons[y].classList.remove(
                "transition-all",
                "duration-300",
                "hover:shadow-lg",
                "hover:shadow-primary/50",
                "active",
                "bg-linear-to-r",
                "from-primary",
                "to-secondary",
                "text-white",
                "shadow-lg",
                "shadow-primary/50"
            );
        }
        this.classList.add(
                "transition-all",
                "duration-300",
                "hover:shadow-lg",
                "hover:shadow-primary/50",
                "active",
                "bg-linear-to-r",
                "from-primary",
                "to-secondary",
                "text-white",
                "shadow-lg",
                "shadow-primary/50"
        );
        var filterValue = this.getAttribute("data-filter");
        for (var i = 0; i < portfolioItem.length; i++) {
            var item = portfolioItem[i];
            var category = item.getAttribute("data-category");
            if (filterValue === "all" || filterValue === category) {
                item.style.display = "block";
                item.style.opacity = "1";
            } else {
                item.style.opacity = "0";
                item.style.display = "none";
            }
        }
    });
}

// gear slider

var sliderSitting = document.getElementById("settings-sidebar")
var gearButton = document.getElementById("settings-toggle");
var closeSitting = document.getElementById("close-settings");
var fontType = document.querySelectorAll(".space-y-3 button");

gearButton.addEventListener("click",function(){
    gearButton.style.right="20rem";
    sliderSitting.classList.remove("translate-x-full")
})

closeSitting.addEventListener("click",function(){
    gearButton.style.right="0rem";
    sliderSitting.classList.add("translate-x-full");
})

// carusile 

var indicator = document.querySelectorAll(".carousel-indicator");
var testimonialCards = document.querySelectorAll(".testimonial-card");
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");

function getVisableCards() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth < 1024) return 2;
    if (window.innerWidth < 640) return 1;
}

function updateIndicators() {
    indicator.forEach(function (btn) {
    if (btn.dataset.index == currentIndex) {
    btn.classList.add("bg-primary", "scale-125", "active");
    btn.classList.remove("bg-slate-400", "dark:bg-slate-600");
    } else {
    btn.classList.remove("bg-primary", "scale-125", "active");
    btn.classList.add("bg-slate-400", "dark:bg-slate-600");
    }
});
}

var currentIndex = 0;
var visableCards = getVisableCards();
var maxIndex = testimonialCards.length - visableCards;

function slideCards() {
    testimonialCards[currentIndex].scrollIntoView({
    behavior: "smooth",
    inline: "start",
    });
    updateIndicators();
}

nextBtn.addEventListener("click", function () {
    currentIndex++;
    if (currentIndex > maxIndex) {
    currentIndex = 0;
    }
    slideCards();
});
prevBtn.addEventListener("click", function () {
    currentIndex--;
    if (currentIndex < 0) {
    currentIndex = maxIndex;
    }
    slideCards();
});

indicator.forEach(function (btn) {
    btn.addEventListener("click", function () {
    currentIndex = btn.dataset.index;
    slideCards();
});
});
// THEME 
var colorBtn = document.querySelectorAll("#theme-colors-grid button");
colorBtn.forEach(function (btn) {
    btn.addEventListener("click", function () {
    var primary = btn.dataset.primary;
    var secondary = btn.dataset.secondary;
    document.documentElement.style.setProperty("--color-primary", primary);
    document.documentElement.style.setProperty("--color-secondary", secondary);
    localStorage.setItem("primary", primary);
    localStorage.setItem("secondary", secondary);
    colorBtn.forEach(function (e) {
        e.classList.remove(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "ring-offset-white",
        "dark:ring-offset-slate-900"
    );
    });
    btn.classList.add(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "ring-offset-white",
        "dark:ring-offset-slate-900"
    );
});
});

var savedPrimary = localStorage.getItem("primary");
var savedSecondary = localStorage.getItem("secondary");

if (savedPrimary && savedSecondary) {
    document.documentElement.style.setProperty("--color-primary", savedPrimary);
    document.documentElement.style.setProperty(
    "--color-secondary",
    savedSecondary
    );
colorBtn.forEach(function (btn) {
    if (btn.dataset.primary === savedPrimary) {
        btn.classList.add(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "ring-offset-white",
        "dark:ring-offset-slate-900"
    );
    }
});
}
// Fonts Type
var fontsBtn = document.querySelectorAll(".my-fonts button");
var body = document.querySelector("body");
if (localStorage.getItem("font")) {
    body.classList.remove("font-cairo", "font-alexandria", "font-tajawal");
    body.classList.add(`font-${localStorage.getItem("font")}`);
    } else {
    localStorage.setItem("font", "tajawal");
    body.classList.add("font-tajawal");
    }
    fontsBtn.forEach(function (btn) {
    fontsBtn.forEach(function (btn) {
        if (btn.dataset.font === localStorage.getItem("font")) {
        btn.classList.add("active");
        } else {
        btn.classList.remove("active");
        }
    });
    btn.addEventListener("click", function () {
        fontsBtn.forEach(function (b) {
        b.classList.remove("active");
        });
        btn.classList.add("active");
        body.classList.remove("font-cairo", "font-tajawal", "font-alexandria");
        body.classList.add(`font-${btn.dataset.font}`);
        localStorage.setItem("font", btn.dataset.font);
    });
});
// Reset Btn
var resetBtn = document.getElementById("reset-settings");
resetBtn.addEventListener("click", function () {
    var firstColorBtn = colorBtn[0];
    var primary = firstColorBtn.dataset.primary;
    var secondary = firstColorBtn.dataset.secondary;
    document.documentElement.style.setProperty("--color-primary", primary);
    document.documentElement.style.setProperty("--color-secondary", secondary);
    colorBtn.forEach(function (btn) {
    btn.classList.remove(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "ring-offset-white",
        "dark:ring-offset-slate-900"
    );
    });
    firstColorBtn.classList.add(
    "ring-2",
    "ring-primary",
    "ring-offset-2",
    "ring-offset-white",
    "dark:ring-offset-slate-900"
    );
    body.classList.remove("font-cairo", "font-alexandria", "font-tajawal");
    body.classList.add("font-tajawal");
    fontsBtn.forEach(function (btn) {
    if (btn.dataset.font === "tajawal") {
        btn.classList.add("active");
    } else {
        btn.classList.remove("active");
    }
});
    localStorage.setItem("font" , "tajawal")
    localStorage.setItem("primary" , "#6366f1")
    localStorage.setItem("secondary" , "#8b5cf6")
});