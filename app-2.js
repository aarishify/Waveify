let search_songs = [
    { songName: 'Ignite, k-391', songArtist: 'Alan Walker', songPath: 'songs/1/1.mp3', coverPath: 'cover/1/1.png' },
    { songName: 'Headlight(feat.KIDDO)[Official lyrics]', songArtist: 'Alan Walker, Alok, KIDDO', songPath: 'songs/1/2.mp3', coverPath: 'cover/1/2.png' },
    { songName: 'Afsos ft AP Dhillon(Official Visualizer)', songArtist: 'Anuv Jain, AP Dhillon', songPath: 'songs/1/3.mp3', coverPath: 'cover/1/3.png' },
    { songName: 'Tera Wo Pyaar_Coke Studio Season 9', songArtist: 'Momina Mustehsan, Asim Azhar', songPath: 'songs/1/4.mp3', coverPath: 'cover/1/4.png' },
    { songName: 'Allen Wlker_Ava Max-Alone_Pt.2', songArtist: 'Alan Walker', songPath: 'songs/1/5.mp3', coverPath: 'cover/1/5.png' },
    { songName: 'Galat_Fahmi-Asim Azhar', songArtist: 'Asim Azhar, Astrid S', songPath: 'songs/1/6.mp3', coverPath: 'cover/1/6.png' },
    { songName: 'Finding Her (Jana Mere Sawalon ka mManzaar tu)', songArtist: 'Kushagra, Bharath', songPath: 'songs/1/7.mp3', coverPath: 'cover/1/7.png' },
    { songName: 'Alan Walker-Darkside(feat.Au_Ra and Tomine Harket)', songArtist: 'Alan Walker, Au/Ra', songPath: 'songs/1/8.mp3', coverPath: 'cover/1/8.png' },
    { songName: 'Shugar_And_Brownies', songArtist: 'DHARIYA', songPath: 'songs/2/9.mp3', coverPath: 'cover/2/1.png' },
    { songName: 'Meri Zindagi Hai Tu', songArtist: 'Asim Azhar, Sabri Sisters', songPath: 'songs/2/10.mp3', coverPath: 'cover/2/2.png' },
    { songName: 'Alan Walker-Alone', songArtist: 'Alan Walker', songPath: 'songs/2/11.mp3', coverPath: 'cover/2/3.png' },
    { songName: 'Afreen Afreen_Coke Studio ', songArtist: 'RFK, Momina Mustehsan', songPath: 'songs/2/12.mp3', coverPath: 'cover/2/4.png' },
    { songName: 'Koi Si', songArtist: 'Afsana Khan', songPath: 'songs/2/13.mp3', coverPath: 'cover/2/5.png' },
    { songName: 'On Mw Way Alan Walker_ Sabrina Carpenter', songArtist: 'Alan Walker', songPath: 'songs/3/1.mp3', coverPath: 'cover/3/1.png' },
    { songName: 'Sarena-Safari', songArtist: 'Serena', songPath: 'songs/3/2.mp3', coverPath: 'cover/3/2.png' },
    { songName: 'DHARIYA_Auggast Dieries', songArtist: 'DHARIYA', songPath: 'songs/3/3.mp3', coverPath: 'cover/3/3.png' },
    { songName: 'Alan Walker-Faded_', songArtist: 'Alan Walker, Iselin Solheim', songPath: 'songs/4/1.mp3', coverPath: 'cover/4/1.png' },
    { songName: 'Majboor', songArtist: 'Sheheryar, Zoha Waseem ', songPath: 'songs/4/2.mp3', coverPath: 'cover/4/2.png' },
    { songName: 'Anuv Jain-Arz Kiya Hai Coke Studio', songArtist: 'Anuv Jain', songPath: 'songs/4/3.mp3', coverPath: 'cover/4/3.png' },
    { songName: 'Gal Sun-Sabaat Batin ft.Rackstar', songArtist: 'Sabat Batin, Rackstar', songPath: 'songs/4/4.mp3', coverPath: 'cover/4/4.png' },
    { songName: 'Imran Khan-Amplifier Unforgettable', songArtist: 'Imran Khan', songPath: 'songs/4/5.mp3', coverPath: 'cover/4/5.png' },
    { songName: 'Same Beef sidhu Moosewala', songArtist: 'Bohemia, Sidhu Moose Wala', songPath: 'songs/4/6.mp3', coverPath: 'cover/4/6.png' },
    { songName: 'Aaya Na Tu_Momina Mustehsan', songArtist: 'Momina Mustehsan, Arjun karnungo', songPath: 'songs/4/7.mp3', coverPath: 'cover/4/7.png' },
    { songName: 'Haseen-Talwinder NDS Rippy', songArtist: 'Talwinder, NDS, Rippy', songPath: 'songs/4/8.mp3', coverPath: 'cover/4/8.png' },
    { songName: 'Jhol_Coke Studio Pakistan_Season 15', songArtist: 'Maanu, Annural Khalid', songPath: 'songs/4/9.mp3', coverPath: 'cover/4/9.png' },
    { songName: 'Anuv Jin-JO TUM MERE HO', songArtist: 'Anuv Jain', songPath: 'songs/4/10.mp3', coverPath: 'cover/4/10.png' },
    { songName: 'Aditya Rikhari-SAMJHO NA', songArtist: 'Aditya Rikhari', songPath: 'songs/4/11.mp3', coverPath: 'cover/4/11.png' },
    { songName: 'Sahiba_Aditya Rikhari_T-Series', songArtist: 'Aditya Rikhari', songPath: 'songs/4/12.mp3', coverPath: 'cover/4/12.png' },
    { songName: 'B Praak_Gurnazar Mastani', songArtist: 'Jaani, B Praak', songPath: 'songs/4/13.mp3', coverPath: 'cover/4/13.png' },
    { songName: 'Saad Lamjarred- Ghazali', songArtist: 'Saad Lamjerred', songPath: 'songs/4/14.mp3', coverPath: 'cover/4/14.png' }
]
let search = document.querySelector('.search-bar-1');
let searchSongCard = Array.from(document.querySelectorAll('.song-card-1'));
let masterplaySearch = Array.from(document.querySelectorAll('.song-card-playbutton-search'));
let search_content = document.querySelector('.search-section');
let songIndexSearch1 = 0;
let songIndexSearch2 = 0;
let songIndexSearch3 = 0;
let songIndexSearch4 = 0;
let all = document.querySelector('.all-content-3');
let music = document.querySelector('.music-content-3');
let playlist_b = document.querySelector('.playlist-library');
let artist_b = document.querySelector('.artist-library');
let continue1 = document.querySelector('.bottom-content-text-library-card-1-1');
let continue2 = document.querySelector('.bottom-content-text-library-card-1-2');
let create = document.querySelector('.create-library');
let setting = document.querySelector('.info-1');
let profile = document.querySelector('.info-2');
//
let makeAllPlaySearch = () => {
    masterplaySearch.forEach((element) => {
        element.src = 'pngs/play.png';
    });
};
//
//Applying cover and name 
searchSongCard.forEach((element, i) => {
    element.querySelector('.song-card-img-search').src = search_songs[i].coverPath;
    element.querySelector('.song-name-search').innerHTML = search_songs[i].songName;
    element.querySelector('.song-artist-search').innerHTML = search_songs[i].songArtist;
})

search_content.classList.add('display-none');
search.addEventListener('input', () => {
    let value = search.value.toLowerCase();
    if (!search.value) {
        search_content.classList.remove('display-none');
    } else {
        search_content.classList.remove('display-none');
    }
    searchSongCard.forEach((element) => {
        let song = element.querySelector('.song-name-search').innerHTML.toLowerCase()
        if (song.includes(value)) {
            element.style.display = 'flex';
        } else {
            element.style.display = 'none';
        }
    })
})
search_content.addEventListener('click', (e) => {
    e.stopPropagation();
});
document.addEventListener('click', () => {
    search_content.classList.add('display-none');
})
searchSongCard.forEach((element) => {
    element.addEventListener('mouseenter', () => {
        element.classList.add('hover')
        element.querySelector('.song-card-img-search').style.opacity = '0.8';
        element.querySelector('.song-card-playbutton-search').style.opacity = '1';
    })
    element.addEventListener('mouseleave', () => {
        element.classList.remove('hover')
        element.querySelector('.song-card-img-search').style.opacity = '1';
        element.querySelector('.song-card-playbutton-search').style.opacity = '0';
    })
})
masterplaySearch.forEach((element) => {
    element.addEventListener('click', () => {
        let tappedSongIndex = parseInt(element.id);
        if (tappedSongIndex <= 7) {
            if (tappedSongIndex !== songIndexSearch1) {
                makeAllPlaySearch();
                songIndexSearch1 = tappedSongIndex;
                masterPlayUpper[songIndexSearch1].click();
                element.src = 'pngs/pause.png'
            } else {
                masterPlayUpper[songIndexSearch1].click();
            }
            search.focus();
            search_content.classList.remove('display-none');
            search.value = "";
        }
        if (tappedSongIndex >= 8 && tappedSongIndex <= 12) {
            if (tappedSongIndex !== songIndexSearch2) {
                songIndexSearch2 = tappedSongIndex;
                makeAllPlaySearch();
                masterPlaylist[songIndexSearch2 - 8].click();
                element.src = 'pngs/pause.png'
            } else {
                masterPlaylist[songIndexSearch2 - 8].click();
            }
            search.focus();
            search_content.classList.remove('display-none');
            search.value = "";
        }
        if (tappedSongIndex >= 13 && tappedSongIndex <= 15) {
            if (tappedSongIndex !== songIndexSearch3) {
                songIndexSearch3 = tappedSongIndex;
                makeAllPlaySearch();
                masterPlaylist2[songIndexSearch3 - 13].click();
                element.src = 'pngs/pause.png'
            } else {
                masterPlaylist2[songIndexSearch3 - 13].click();
            }
            search.focus();
            search_content.classList.remove('display-none');
            search.value = "";
        }
        if (tappedSongIndex >= 16 && tappedSongIndex <= 29) {
            if (tappedSongIndex !== songIndexSearch4) {
                songIndexSearch4 = tappedSongIndex;
                makeAllPlaySearch();
                masterPlayRec[songIndexSearch4 - 16].click();
                element.src = 'pngs/pause.png'
            } else {
                masterPlayRec[songIndexSearch4 - 16].click();
            }
            search.focus();
            search_content.classList.remove('display-none');
            search.value = "";
        }
    })
})
all.style.cssText = ' background-color: white; color:black;';
all.addEventListener('click', () => {
    all.style.cssText = 'background-color: white; color:black;';
    music.style.cssText = 'background-color: rgba(255, 255, 255, 0.1); color:white;';
    document.querySelector('.content-playlist-1').classList.remove('display-none')
    document.querySelector('.content-playlist-2').classList.remove('display-none')
    document.querySelector('.heading-recommandation').innerHTML = 'Songs you might like';
})
music.addEventListener('click', () => {
    all.style.cssText = 'background-color: rgba(255, 255, 255, 0.1); color:white;';
    music.style.cssText = 'background-color: white; color:black;';
    document.querySelector('.content-playlist-1').classList.add('display-none')
    document.querySelector('.content-playlist-2').classList.add('display-none')
    document.querySelector('.heading-recommandation').innerHTML = 'Songs For You';
})
playlist_b.style.cssText = ' background-color: white; color:black;';
document.querySelector('.content-library-2').classList.add('display-none');
playlist_b.addEventListener('click', () => {
    playlist_b.style.cssText = 'background-color: white; color:black;';
    artist_b.style.cssText = 'background-color: rgba(255, 255, 255, 0.1); color:white;';
    document.querySelector('.content-library').classList.remove('display-none')
    document.querySelector('.content-library-2').classList.add('display-none')
})
artist_b.addEventListener('click', () => {
    playlist_b.style.cssText = 'background-color: rgba(255, 255, 255, 0.1); color:white;';
    artist_b.style.cssText = 'background-color: white; color:black;';
    document.querySelector('.content-library').classList.add('display-none')
    document.querySelector('.content-library-2').classList.remove('display-none')
})
continue1.addEventListener('click', () => {
    masterPlayUpper[5].click();
})
continue2.addEventListener('click', () => {
    masterPlaylist[3].click();
})
create.addEventListener('click', () => {
        document.querySelector('.profile').classList.add('none');
        document.querySelector('.setting').classList.add('debaar');
    let create_content = document.querySelector('.create-content');
    if (create_content.classList.contains('remove')) {
        create_content.classList.remove('remove');
        document.querySelector('.plus').style.cssText = 'transform:rotate(45deg); transition:0.4s ease;'
    } else {
        create_content.classList.add('remove')
        document.querySelector('.plus').style.cssText = 'transform:rotate(-0deg); transition:0.4s ease;'
    }
})
setting.addEventListener('click', () => {
        document.querySelector('.create-content').classList.add('remove');
        document.querySelector('.plus').style.cssText = 'transform:rotate(-0deg); transition:0.4s ease;'
        document.querySelector('.profile').classList.add('none');
    if (document.querySelector('.setting').classList.contains('debaar')) {
        document.querySelector('.setting').classList.remove('debaar');
    } else {
        document.querySelector('.setting').classList.add('debaar');
    }
})
document.querySelector('.plus-1').addEventListener('click', () => {
    setting.click();
})
profile.addEventListener('click', () => {
        document.querySelector('.create-content').classList.add('remove');
        document.querySelector('.plus').style.cssText = 'transform:rotate(-0deg); transition:0.4s ease;' 
        document.querySelector('.setting').classList.add('debaar');
    if (document.querySelector('.profile').classList.contains('none')) {
        document.querySelector('.profile').classList.remove('none');
    } else {
        document.querySelector('.profile').classList.add('none');
    }
})
document.querySelector('.plus-2').addEventListener('click', () => {
    profile.click();
})
document.querySelector('.edit').addEventListener('click',()=>{
    alert('Feature is Comming Soon!')
})