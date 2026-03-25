// khởi tạo dữ liệu để lưu vào localstorage 

let song =  JSON.parse(localStorage.getItem("songs")) || [];


let id ; 
let songtable = document.getElementById("songTable");
let titleInput = document.getElementById("title");
let artistInput = document.getElementById("artist");
let submitBtn = document.getElementById("submitBtn");
let formTitle = document.getElementById("formTitle");

function renderSong (){
    songtable.innerHTML ="";
    song.forEach((item) => {
        songtable.innerHTML += `
            <tr>
                <th>${item.id}</th>
                <th>${item.title}</th>
                <th>${item.artist}</th>
                <th>
                      <button class="btn-edit" onclick="editSong(${item.id})" >Sua</button>
                      <button class="btn-delete" onclick="deleteSong(${item.id})" >Xoa</button>
                </th>
            </tr>
        `;
    });
}
// case 1: chuc nang them 

function addSubmit (){
    let title = titleInput.value.trim();
    let artist = artistInput.value.trim();
    if (!title || !artist){
        alert("Nhap thong tin day du");
        return ;
    } 
    if (song.length == 0 ){
        id = 1 ;
    }else { 
        id = song[song.length - 1].id + 1 ; 
    }
    let newSong = { 
        id : id ,
        title , 
        artist , 
    }
    
    
    song.push(newSong);    
    localStorage.setItem("song", JSON.stringify(song));
    titleInput.value = "";
    artistInput.value = "";
    renderSong();
}

// sua xoa 

function deleteSong (){
    // let idSong = prompt("Nhap id muon xoa: ");
    let index = song.findIndex(value => value.id === id);

    let confirmDeltet = confirm("Ban chac chan muon xoa khong");
    if(confirmDeltet){
        song.splice(index,1);
        alert("Xoa khoi danh sach thanh cong");
        localStorage.setItem("song" , JSON.stringify(song));
     }
    renderSong();
    

}

function editSong (){
    let index = song.find(value => value.id === id);
    if (index){
        titleInput.value=index.title ;
        artistInput.vlaue=index.title ;
        id = id ; 
        submitBtn.innerHTML = "Edit now";
        formTitle.innerHTML = "Sua bai hat"
    }
}

function searchSong (){

    let nameSong = prompt(
        "Nhap ten muon tim kiem"
    ).trim().toLowerCase();

    let result = song.find(
        value => value.title
            .toLowerCase()
            .includes(nameSong)
    );

    if (result){

        alert(
            "Tim thay: " +
            result.title +
            " - " +
            result.artist
        );

    } 
    else {

        alert("Khong tim thay");

    }
}
