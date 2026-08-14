let users = [
    {
        name: "Isha Sharma",
        pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpVvBGcjNgdaAQd16iv85aQxoy3fHZr_VzgMwZJAe8hQ&s=10",
        bio: "coffee > everything ☕ | dream big ✨"
    },
    {
        name: "Kiara Mehta",
        pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqmOES95iEN4MA0IosOwNQLIHeDP2-Ksz2Wgms_e1kiw&s=10",
        bio: "main character energy ✨ | good vibes only"
    },
    {
        name: "Isha Oberoi",
        pic: "https://thumbs.dreamstime.com/b/healthy-woman-24084475.jpg",
        bio: "late night thinker 🌙 | chasing dreams"
    },
    {
        name: "Ojin Oklawa",
        pic: "https://thumbs.dreamstime.com/b/smiling-hispanic-woman-park-pretty-young-adult-female-102637253.jpg",
        bio: "too glam to give a damn 💅 | filter free soul"
    },
    {
        name: "Ananya Singh",
        pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5V3_biyHpKi-oAKAUWaZ2XS-BBSZBaZ0zALwAmKlntb4Yak3FPWAQ39__&s=10",
        bio: "creating my own story 🌸 | stay positive"
    },
    {
        name: "Riya Kapoor",
        pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgSqYbNCBCo_Q1rehjH2WkBrdlPz8nPtfJi3QeE6qBWg&s=10",
        bio: "music lover 🎧 | peaceful mind"
    },
    {
        name: "Meera Gupta",
        pic: "https://images.pexels.com/photos/33787505/pexels-photo-33787505/free-photo-of-traditional-assamese-woman-in-cultural-dress.jpeg",
        bio: "simple girl | big dreams 🚀"
    },
    {
        name: "Sanya Verma",
        pic: "https://media.istockphoto.com/id/1313502972/photo/portrait-of-beautiful-woman-having-fun.jpg?s=612x612&w=0&k=20&c=DHGWp3wIoSlpjK9xFdARpgpyo4t-hIzuqOSx5ZyRsHA=",
        bio: "coding & coffee 💻☕ | learning everyday"
    },
    {
        name: "Nisha Raj",
        pic: "https://img.magnific.com/premium-photo/indian-woman-auto-rickshaw_250865-502.jpg",
        bio: "smile more 😊 | worry less"
    },
    {
        name: "Kavya Malhotra",
        pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUVR2gr8AmjF94GV2zCcrAgfL2OVM7eUzuMdazATSavcvGBcHP5aPu0U3L&s=10",
        bio: "living the moment 🌷 | stay real"
    }
];
function showUsers(arr){
    arr.forEach(function(user){
        //create outer card div
        const card = document.createElement("div");
        card.classList.add("card");

        //create image
        const img = document.createElement("img");
        img.src = user.pic;
        img.classList.add("bg-img");

        //create blurred-layer div
        const blurredLayer = document.createElement("div");
        blurredLayer.style.backgroundImage = `url(${user.pic})`;
        blurredLayer.classList.add("blurred-layer");

        //create content div
        const content = document.createElement("div");
        content.classList.add("content");

        //create h3 and paragraph
        const heading = document.createElement("h3");
        heading.textContent = "User.name";

        const para = document.createElement("p");
        para.textContent=user.bio;

    //Append heading and paragraph to content
    content.appendChild(heading);
    content.appendChild(para);

    //Append all to card
    card.appendChild(img);
    card.appendChild(blurredLayer);
    card.appendChild(content);

    //Finally, append card to the body or any container
    
    document.querySelector(".cards").appendChild(card);

    });
}
showUsers(users);

let inp = document.querySelector(".inp");
inp.addEventListener("input",function(){
    let newUsers =users.filter((user)=>{
        return user.name.startsWith(inp.value)

    });
    document.querySelector(".cards").innerHTML="";
    showUsers(newUsers);
});
