document.addEventListener("DOMContentLoaded", function () {
  const btn = document.getElementById("showImgBtn");
  const mg = document.getElementById("myImage");

  btn.addEventListener("click", function () {
    if (img.style.display === "none") {
      mg.img.src = "/img/wa.png";
      img.style.display = "block"  
    } else {
      img.style.display = "none";    
    }
  });
});


function addImg () {
  btn = document.getElementById(ShowImgBtn);
  btn.addEventListener ("click", function () {
    const newImg = document.createElement("img");
  newImg.src = "img/wa.png";
  newImg.alt = "ikon WA";
  newImg.style.width = "100px";

  btn.append(newImg)
  } )
}