let ultramanImages = [
    "https://upload.wikimedia.org/wikipedia/en/4/4e/Ultraman_Profile_Photo.jpg",
    "https://tsuburaya-prod.com/wp-content/uploads/2022/03/Ultrawoman-Decker-Top.png",
    "https://www.shutterstock.com/image-photo/japan-group-picture-many-plastic-600nw-2516643703.jpg",
    "https://images.alphacoders.com/123/1231582.jpg",
    "https://c4.wallpaperflare.com/wallpaper/592/96/962/ultraman-artwork-city-glass-building-hd-wallpaper-preview.jpg",
    "https://images5.alphacoders.com/123/1231583.jpg",
]

const imgs = document.getElementsByTagName("img")

const observer = new MutationObserver(() => {
for( let i =0 ; i < imgs.length ; i++){
    const randomImg = Math.floor(Math.random() * (ultramanImages.length))
    console.log(randomImg)
     imgs[i].src = ultramanImages[randomImg]
}
});

observer.observe(document.body, { childList: true, subtree: true });