function upDate(previewPic) {
    console.log("Mouse over / focus on image!");
    console.log("Alt:", previewPic.alt);
    console.log("Source:", previewPic.src);

    var preview = document.getElementById("image");
    preview.textContent = previewPic.alt;
    preview.style.backgroundImage = "url('" + previewPic.src + "')";
}

function undo() {
    var preview = document.getElementById("image");
    preview.style.backgroundImage = "url('')";
    preview.textContent = "Hover over an image below to display here";
}

function addTabFocus() {
    console.log("The page has loaded: addTabFocus() is running!");

    var images = document.querySelectorAll(".gallery img");

    for (var i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
        console.log("tabindex added to image " + (i + 1));
    }
}
