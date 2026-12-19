const navTab = document.querySelectorAll("nav ul li a");

navTab.forEach(tab => {
 tab.addEventListener('click', function() {
  navTab.forEach(item => item.classList.remove('active'));
  this.classList.add('active');
  const category = tab.getAttribute("href").replace("#", "");
  const images = tabImages[category];
  if (images) {
   document.getElementById("1").src = images[1];
   document.getElementById("2").src = images[2];
   document.getElementById("3").src = images[3];
   document.getElementById("4").src = images[4];
  }
 });

});

const tabImages = {
 fruit: {
  1: "https://images.unsplash.com/photo-1630563451961-ac2ff27616ab",
  2: "https://images.unsplash.com/photo-1670808439268-79d2cb00a46e",
  3: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb",
  4: "https://images.unsplash.com/photo-1764630350810-2846f769ad25"
 },
 juice: {
  1: "https://images.unsplash.com/photo-1534336810865-0beae4c81278",
  2: "https://images.unsplash.com/photo-1509459331813-67a0c10e527c",
  3: "https://images.unsplash.com/photo-1534337438738-a4fd3eab3930",
  4: "https://images.unsplash.com/photo-1720163194356-4927e1dfb53d"
 },
 sliced: {
  1: "https://images.unsplash.com/photo-1679065103706-fd39ca1419a5",
  2: "https://images.unsplash.com/photo-1590005354167-6da97870c757",
  3: "https://images.unsplash.com/photo-1515846793739-9528018713bc",
  4: "https://images.unsplash.com/photo-1566763567703-f200a6dcc21e"
 }
}