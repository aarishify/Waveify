let songs = [
    { songName: 'Ignite, k-391', songArtist: 'Alan Walker', songPath: 'songs/1/1.mp3', coverPath: 'cover/1/1.png' },
    { songName: 'Headlight(feat.KIDDO)[Official lyrics]', songArtist: 'Alan Walker, Alok, KIDDO', songPath: 'songs/1/2.mp3', coverPath: 'cover/1/2.png' },
    { songName: 'Afsos ft AP Dhillon(Official Visualizer)', songArtist: 'Anuv Jain, AP Dhillon', songPath: 'songs/1/3.mp3', coverPath: 'cover/1/3.png' },
    { songName: 'Tera Wo Pyaar_Coke Studio Season 9', songArtist: 'Momina Mustehsan, Asim Azhar', songPath: 'songs/1/4.mp3', coverPath: 'cover/1/4.png' },
    { songName: 'Allen Wlker_Ava Max-Alone_Pt.2', songArtist: 'Alan Walker', songPath: 'songs/1/5.mp3', coverPath: 'cover/1/5.png' },
    { songName: 'Galat_Fahmi-Asim Azhar', songArtist: 'Asim Azhar, Astrid S', songPath: 'songs/1/6.mp3', coverPath: 'cover/1/6.png' },
    { songName: 'Finding Her (Jana Mere Sawalon ka mManzaar tu)', songArtist: 'Kushagra, Bharath', songPath: 'songs/1/7.mp3', coverPath: 'cover/1/7.png' },
    { songName: 'Alan Walker-Darkside(feat.Au_Ra and Tomine Harket)', songArtist: 'Alan Walker, Au/Ra', songPath: 'songs/1/8.mp3', coverPath: 'cover/1/8.png' }
]
let playlistSongs = [
    { songName: 'Shugar_And_Brownies', songArtist: 'DHARIYA', songPath: 'songs/2/9.mp3', coverPath: 'cover/2/1.png' },
    { songName: 'Meri Zindagi Hai Tu', songArtist: 'Asim Azhar, Sabri Sisters', songPath: 'songs/2/10.mp3', coverPath: 'cover/2/2.png' },
    { songName: 'Alan Walker-Alone', songArtist: 'Alan Walker', songPath: 'songs/2/11.mp3', coverPath: 'cover/2/3.png' },
    { songName: 'Afreen Afreen_Coke Studio ', songArtist: 'RFK, Momina Mustehsan', songPath: 'songs/2/12.mp3', coverPath: 'cover/2/4.png' },
    { songName: 'Koi Si', songArtist: 'Afsana Khan', songPath: 'songs/2/13.mp3', coverPath: 'cover/2/5.png' }
]
let playlistSong2 = [
    { songName: 'On Mw Way Alan Walker_ Sabrina Carpenter', songArtist: 'Alan Walker', songPath: 'songs/3/1.mp3', coverPath: 'cover/3/1.png' },
    { songName: 'Sarena-Safari', songArtist: 'Serena', songPath: 'songs/3/2.mp3', coverPath: 'cover/3/2.png' },
    { songName: 'DHARIYA_Auggast Dieries', songArtist: 'DHARIYA', songPath: 'songs/3/3.mp3', coverPath: 'cover/3/3.png' }
]
let recommandedSong = [
    { songName: 'Alan Walker-Faded_', songArtist: 'Alan Walker, Iselin Solheim', songPath: 'songs/4/1.mp3', coverPath: 'cover/4/1.png' },
    { songName: 'Majboor', songArtist: 'Sheheryar, Zoha Waseem ', songPath: 'songs/4/2.mp3', coverPath: 'cover/4/2.png' },
    { songName: 'Anuv Jain-Arz Kiya Hai Coke Studio', songArtist: 'Anuv Jain', songPath: 'songs/4/3.mp3', coverPath: 'cover/4/3.png' },
    { songName: 'Gal Sun-Sabaat Batin ft.Rackstar', songArtist: 'Sabat Batin, Rackstar', songPath: 'songs/4/4.mp3', coverPath: 'cover/4/4.png' },
    { songName: 'Imran Khan-Amplifier Unforgettable', songArtist: 'Imran Khan', songPath: 'songs/4/5.mp3', coverPath: 'cover/4/5.png' },
    { songName: 'Same Beef sidhu Moosewala', songArtist: 'Bohemia, Sidhu Moose Wala', songPath: 'songs/4/6.mp3', coverPath: 'cover/4/6.png' },
    { songName: 'Aaya Na Tu_Momina Mustehsan', songArtist: 'Momina Mustehsan', songPath: 'songs/4/7.mp3', coverPath: 'cover/4/7.png' },
    { songName: 'Haseen-Talwinder NDS Rippy', songArtist: 'Talwinder, NDS, Rippy', songPath: 'songs/4/8.mp3', coverPath: 'cover/4/8.png' },
    { songName: 'Jhol_Coke Studio Pakistan_Season 15', songArtist: 'Maanu, Annural Khalid', songPath: 'songs/4/9.mp3', coverPath: 'cover/4/9.png' },
    { songName: 'Anuv Jin-JO TUM MERE HO', songArtist: 'Anuv Jain', songPath: 'songs/4/10.mp3', coverPath: 'cover/4/10.png' },
    { songName: 'Aditya Rikhari-SAMJHO NA', songArtist: 'Aditya Rikhari', songPath: 'songs/4/11.mp3', coverPath: 'cover/4/11.png' },
    { songName: 'Sahiba_Aditya Rikhari_T-Series', songArtist: 'Aditya Rikhari', songPath: 'songs/4/12.mp3', coverPath: 'cover/4/12.png' },
    { songName: 'B Praak_Gurnazar Mastani', songArtist: 'Jaani, B Praak', songPath: 'songs/4/13.mp3', coverPath: 'cover/4/13.png' },
    { songName: 'Saad Lamjarred- Ghazali', songArtist: 'Saad Lamjerred', songPath: 'songs/4/14.mp3', coverPath: 'cover/4/14.png' }
]
// Declaring Variables
console.log("Welcome to My_Music");
let title = document.querySelector('title')
let audioElement = new Audio('songs/1/2.mp3');
let currentSection = -1
//
let SongIndex = 0;
let playlistIndex = 0;
let playlistIndex2 = 0;
let recSongIndex = 0;
//
let masterPlay = document.querySelector('.play-pause');
let masterPlayUpper = Array.from(document.querySelectorAll('.play-button-upper'));
let masterPlaylist = Array.from(document.querySelectorAll('.play-button-playlist-1'));
let masterPlaylist2 = Array.from(document.querySelectorAll('.play-button-playlist-2-1'));
let masterPlayRec = Array.from(document.querySelectorAll('.play-button-recommanded-1'));
//
let card = Array.from(document.querySelectorAll('.card-1'));
let playlistCard = Array.from(document.querySelectorAll('.playlist-card-1'));
let playlistCard2 = Array.from(document.querySelectorAll('.playlist-card-2'));
let recSongCard = Array.from(document.querySelectorAll('.recommanded-card-1'));
//
let gifElement1 = Array.from(document.querySelectorAll('.music-playing-gif'));
let gifElement2 = Array.from(document.querySelectorAll('.gif-playlist'));
let gifElement3 = Array.from(document.querySelectorAll('.gif-playlist-2'));
let gifElement4 = Array.from(document.querySelectorAll('.gif-recommanded'));
//
let next = document.querySelector('.next');
let previous = document.querySelector('.previous');
//
let myProgressBar = document.querySelector('.my-progress-bar');
// Making Needed Functions
let makeAllPlay = () => {
    masterPlayUpper.forEach((element) => {
        element.src = 'pngs/play.png';
    })
}
let makeAllPlaylistplay = () => {
    masterPlaylist.forEach((element) => {
        element.src = 'pngs/play.png'
    })
}
let makeAllPlaylistplay2 = () => {
    masterPlaylist2.forEach((element) => {
        element.src = 'pngs/play.png'
    })
}
let makeAllPlayRec = () => {
    masterPlayRec.forEach((element) => {
        element.src = 'pngs/play.png'
    })
}
let updategif1 = () => {
    gifElement1.forEach((element) => {
        element.style.opacity = 0;
    })
}
let updategif2 = () => {
    gifElement2.forEach((element) => {
        element.style.opacity = 0;
    })
}
let updategif3 = () => {
    gifElement3.forEach((element) => {
        element.style.opacity = 0;
    })
}
let updategif4 = () => {
    gifElement4.forEach((element) => {
        element.style.opacity = 0;
    })
}
let updateGifSection1 = () => {
    card.forEach((element) => {
        element.addEventListener('mouseleave', () => {
            if (audioElement.paused) {
                gifElement1[SongIndex].style.opacity = '0';
            } else {
                gifElement1[SongIndex].style.opacity = '0';
            }
        })
    })
}
let updateGifSection2 = () => {
    playlistCard.forEach((element) => {
        element.addEventListener('mouseleave', () => {
            if (audioElement.paused) {
                gifElement2[playlistIndex].style.opacity = 0;
            } else {
                gifElement2[playlistIndex].style.opacity = 0;
            }
        })

    })
}
let updateGifSection3 = () => {
    playlistCard2.forEach((element) => {
        element.addEventListener('mouseleave', () => {
            if (audioElement.paused) {
                gifElement3[playlistIndex2].style.opacity = 0;
            } else {
                gifElement3[playlistIndex2].style.opacity = 0;
            }
        })
    })
}
let updateGifSection4 = () => {
    recSongCard.forEach((element) => {
        element.addEventListener('mouseleave', () => {
            if (audioElement.paused) {
                gifElement4[recSongIndex].style.opacity = 0;
            } else {
                gifElement4[recSongIndex].style.opacity = 0;
            }
        })
    })
}
//masterPlay button functionaliy 
masterPlay.addEventListener('click', () => {
    if (audioElement.paused) {
        audioElement.play();
        masterPlay.src = 'pngs/pause.png'
        if (currentSection === 1) {
            masterPlayUpper.forEach((button) => {
                button.src = 'pngs/play.png';
            });
            masterPlayUpper[SongIndex].src = 'pngs/pause.png';
            gifElement1.forEach((element) => {
                element.style.opacity = 0;
            })
            gifElement1[SongIndex].style.opacity = 1;
        }
        if (currentSection === 2) {
            masterPlaylist.forEach((button) => {
                button.src = 'pngs/play.png';
            });
            masterPlaylist[playlistIndex].src = 'pngs/pause.png';

            gifElement2.forEach((element) => {
                element.style.opacity = 0;
            })
            gifElement2[playlistIndex].style.opacity = 1;
        }
        if (currentSection === 3) {
            masterPlaylist2.forEach((button) => {
                button.src = 'pngs/play.png'
            })
            masterPlaylist2[playlistIndex2].src = 'pngs/pause.png'
            gifElement3.forEach((element) => {
                element.style.opacity = 0;
            })
            gifElement3[playlistIndex2].style.opacity = 1;
        }
        if (currentSection === 4) {
            masterPlayRec.forEach((button) => {
                button.src = 'pngs/play.png'
            })
            masterPlayRec[recSongIndex].src = 'pngs/pause.png'
            gifElement4.forEach((element) => {
                element.style.opacity = 0;
            })
            gifElement4[recSongIndex].style.opacity = 1;
        }
        if (currentSection === 5) {
            masterplaySearch.forEach((element) => {
                element.src = 'pngs/play.png';
            })
            masterplaySearch[songIndexSearch].src = 'pngs/pause.png'
        }
    } else {
        audioElement.pause();
        masterPlay.src = 'pngs/play.png'
        if (currentSection === 1) {
            masterPlayUpper.forEach((element) => {
                element.src = 'pngs/play.png'
            })
            gifElement1.forEach((element) => {
                element.style.opacity = 0;
            })
        }
        if (currentSection === 2) {
            masterPlaylist.forEach((element) => {
                element.src = 'pngs/play.png'
            })
            gifElement2.forEach((element) => {
                element.style.opacity = 0;
            })
        }
        if (currentSection === 3) {
            masterPlaylist2.forEach((element) => {
                element.src = 'pngs/play.png'
            })
            gifElement3.forEach((element) => {
                element.style.opacity = 0;
            })
        }
        if (currentSection === 4) {
            masterPlayRec.forEach((element) => {
                element.src = 'pngs/play.png'
            })
            gifElement4.forEach((element) => {
                element.style.opacity = 0;
            })
        }
        if (currentSection === 5) {
            masterplaySearch.forEach((element) => {
                element.src = 'pngs/play.png'
            })
        }
    }
})
//Next button functionality 
document.querySelector('.next').addEventListener('click', () => {
    if (currentSection === 1) {
        if (SongIndex >= 7) {
            SongIndex = 0;
        } else {
            SongIndex += 1
        }
        audioElement.src = `songs/1/${SongIndex + 1}.mp3`;
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.src = 'pngs/pause.png'
        gifElement1.forEach((element) => {
            element.style.opacity = 0;
        });
        gifElement1[SongIndex].style.opacity = '1';
        masterPlayUpper.forEach((button) => {
            button.src = 'pngs/play.png';
            masterPlayUpper[SongIndex].src = 'pngs/pause.png';
        });
        document.querySelector('.show-song-img-1').src = `cover/1/${SongIndex + 1}.png`
        document.querySelector('.background-acent').src = `cover/1/${SongIndex + 1}.png`
        document.querySelector('.show-song-text-1').innerHTML = songs[SongIndex].songName;
        title.innerHTML = songs[SongIndex].songName;
    } if (currentSection === 2) {
        if (playlistIndex >= 4) {
            playlistIndex = 0
        } else {
            playlistIndex += 1
        }
        audioElement.src = `songs/2/${playlistIndex + 1}.mp3`;
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.src = 'pngs/pause.png'
        gifElement2.forEach((element) => {
            element.style.opacity = 0;
        });
        gifElement2[playlistIndex].style.opacity = '1';
        masterPlaylist.forEach((button) => {
            button.src = 'pngs/play.png';
            masterPlaylist[playlistIndex].src = 'pngs/pause.png';
        });
        document.querySelector('.show-song-img-1').src = `cover/2/${playlistIndex + 1}.png`
        document.querySelector('.background-acent').src = `cover/2/${playlistIndex + 1}.png`
        document.querySelector('.show-song-text-1').innerHTML = playlistSongs[playlistIndex].songName;
        title.innerHTML = playlistSongs[playlistIndex].songName;
    } if (currentSection === 3) {
        if (playlistIndex2 >= 2) {
            playlistIndex2 = 0
        } else {
            playlistIndex2 += 1
        }
        audioElement.src = `songs/3/${playlistIndex2 + 1}.mp3`;
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.src = 'pngs/pause.png'
        gifElement3.forEach((element) => {
            element.style.opacity = 0;
        });
        gifElement3[playlistIndex2].style.opacity = '1';
        masterPlaylist2.forEach((button) => {
            button.src = 'pngs/play.png';
            masterPlaylist2[playlistIndex2].src = 'pngs/pause.png';
        });
        document.querySelector('.show-song-img-1').src = `cover/3/${playlistIndex2 + 1}.png`;
        document.querySelector('.background-acent').src = `cover/3/${playlistIndex2 + 1}.png`;
        document.querySelector('.show-song-text-1').innerHTML = playlistSong2[playlistIndex2].songName;
        title.innerHTML = playlistSong2[playlistIndex2].songName;

    } if (currentSection === 4) {
        if (recSongIndex >= 13) {
            recSongIndex = 0
        } else {
            recSongIndex += 1
        }
        audioElement.src = `songs/4/${recSongIndex + 1}.mp3`;
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.src = 'pngs/pause.png'
        gifElement4.forEach((element) => {
            element.style.opacity = 0;
        });
        gifElement4[recSongIndex].style.opacity = '1';
        masterPlayRec.forEach((button) => {
            button.src = 'pngs/play.png';
            masterPlayRec[recSongIndex].src = 'pngs/pause.png';
        });
        document.querySelector('.show-song-img-1').src = `cover/4/${recSongIndex + 1}.png`;
        document.querySelector('.background-acent').src = `cover/4/${recSongIndex + 1}.png`;
        document.querySelector('.show-song-text-1').innerHTML = recommandedSong[recSongIndex].songName;
        title.innerHTML = recommandedSong[recSongIndex].songName;

    } 
})
//Previous button functionality 
document.querySelector('.previous').addEventListener('click', () => {
    if (currentSection === 1) {
        if (SongIndex <= 0) {
            SongIndex = 7;
        } else {
            SongIndex -= 1
        }
        audioElement.src = `songs/1/${SongIndex + 1}.mp3`;
        audioElement.play();
        audioElement.currentTime = 0;
        masterPlay.src = 'pngs/pause.png'
        gifElement1.forEach((element) => {
            element.style.opacity = 0;
        });
        gifElement1[SongIndex].style.opacity = '1';
        masterPlayUpper.forEach((button) => {
            button.src = 'pngs/play.png';
        });
        masterPlayUpper[SongIndex].src = 'pngs/pause.png';
        document.querySelector('.show-song-img-1').src = `cover/1/${SongIndex + 1}.png`
        document.querySelector('.background-acent').src = `cover/1/${SongIndex + 1}.png`
        document.querySelector('.show-song-text-1').innerHTML = songs[SongIndex].songName
        title.innerHTML = songs[SongIndex].songName
    } if (currentSection === 2) {
        if (playlistIndex <= 0) {
            playlistIndex = 4
        } else {
            playlistIndex -= 1
        }
        audioElement.src = `songs/2/${playlistIndex + 1}.mp3`;
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.src = 'pngs/pause.png'
        gifElement2.forEach((element) => {
            element.style.opacity = 0;
        });
        gifElement2[playlistIndex].style.opacity = '1';
        masterPlaylist.forEach((button) => {
            button.src = 'pngs/play.png';
            masterPlaylist[playlistIndex].src = 'pngs/pause.png';
        });
        document.querySelector('.show-song-img-1').src = `cover/2/${playlistIndex + 1}.png`
        document.querySelector('.background-acent').src = `cover/2/${playlistIndex + 1}.png`
        document.querySelector('.show-song-text-1').innerHTML = playlistSongs[playlistIndex].songName;
        title.innerHTML = playlistSongs[playlistIndex].songName;
    } if (currentSection === 3) {
        if (playlistIndex2 <= 0) {
            playlistIndex2 = 2
        } else {
            playlistIndex2 -= 1
        }
        audioElement.src = `songs/3/${playlistIndex2 + 1}.mp3`;
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.src = 'pngs/pause.png'
        gifElement3.forEach((element) => {
            element.style.opacity = 0;
        });
        gifElement3[playlistIndex2].style.opacity = 1;
        masterPlaylist2.forEach((button) => {
            button.src = 'pngs/play.png';
            masterPlaylist2[playlistIndex2].src = 'pngs/pause.png';
        });
        document.querySelector('.show-song-img-1').src = `cover/3/${playlistIndex2 + 1}.png`;
        document.querySelector('.background-acent').src = `cover/3/${playlistIndex2 + 1}.png`;
        document.querySelector('.show-song-text-1').innerHTML = playlistSong2[playlistIndex2].songName;
        title.innerHTML = playlistSong2[playlistIndex2].songName;
    } if (currentSection === 4) {
        if (recSongIndex <= 0) {
            recSongIndex = 13
        } else {
            recSongIndex -= 1
        }
        audioElement.src = `songs/4/${recSongIndex + 1}.mp3`;
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.src = 'pngs/pause.png'
        gifElement4.forEach((element) => {
            element.style.opacity = 0;
        });
        gifElement4[recSongIndex].style.opacity = '1';
        masterPlayRec.forEach((button) => {
            button.src = 'pngs/play.png';
            masterPlayRec[recSongIndex].src = 'pngs/pause.png';
        });
        document.querySelector('.show-song-img-1').src = `cover/4/${recSongIndex + 1}.png`;
        document.querySelector('.background-acent').src = `cover/4/${recSongIndex + 1}.png`;
        document.querySelector('.show-song-text-1').innerHTML = recommandedSong[recSongIndex].songName;
        title.innerHTML = recommandedSong[recSongIndex].songName;
    }
})
//Audio loop
audioElement.addEventListener('ended', () => {
    document.querySelector('.next').click();
})
//my progress bar functionality 
audioElement.addEventListener('timeupdate', () => {
    myProgressBar.value = parseInt((audioElement.currentTime / audioElement.duration) * 100);
})
myProgressBar.addEventListener('change', () => {
    audioElement.currentTime = parseInt((myProgressBar.value * audioElement.duration) / 100)
})
//Section-1 applying content
card.forEach((element, i) => {
    element.querySelector('.asim-azhar-card-img').src = songs[i].coverPath
    element.querySelector('.song-name').innerHTML = songs[i].songName
})
// masterPlayUpper hover
card.forEach((element) => {
    element.addEventListener('mouseenter', () => {
        element.querySelector('.play-button-upper').style.opacity = '1';
    })
    element.addEventListener('mouseleave', () => {
        element.querySelector('.play-button-upper').style.opacity = '0';
    })
})
//masterPlayUpper functionality 
masterPlayUpper.forEach((element) => {
    element.addEventListener('click', () => {
        currentSection = 1;
        updategif2();
        updategif3();
        updategif4();
        makeAllPlaylistplay();
        makeAllPlaylistplay2();
        makeAllPlayRec();
        let clickedSongIndex = parseInt(element.id);
        if (SongIndex !== clickedSongIndex) {
            makeAllPlay();
            SongIndex = clickedSongIndex;
            audioElement.src = `songs/1/${SongIndex + 1}.mp3`;
            audioElement.play();
            element.src = 'pngs/pause.png';
            masterPlay.src = 'pngs/pause.png'
        } else {
            audioElement.src = `songs/1/${SongIndex + 1}.mp3`;
            if (audioElement.paused) {
                audioElement.play();
                element.src = 'pngs/pause.png';
                masterPlay.src = 'pngs/pause.png'
            } else {
                audioElement.pause();
                element.src = 'pngs/play.png'
                masterPlay.src = 'pngs/play.png'
            }
        }
        gifElement1.forEach((element) => {
            element.style.opacity = 0;
        });
        gifElement1[SongIndex].style.opacity = '1';
        card.forEach((element) => {
            element.addEventListener('mouseleave', () => {
                if (audioElement.paused) {
                    gifElement1[SongIndex].style.opacity = '0';
                } else {
                    gifElement1[SongIndex].style.opacity = '1';
                }
            })
        })
        if (audioElement.paused) {
            gifElement1[SongIndex].style.opacity = '0';
        } else {
            gifElement1[SongIndex].style.opacity = '1';
        }

        document.querySelector('.show-song-img-1').src = `cover/1/${SongIndex + 1}.png`
        document.querySelector('.background-acent').src = `cover/1/${SongIndex + 1}.png`
        document.querySelector('.show-song-text-1').innerHTML = songs[SongIndex].songName
        title.innerHTML = songs[SongIndex].songName
        updateGifSection2();
        updateGifSection3();
        updateGifSection4();
    })
})
//Section-2 Applying content
playlistCard.forEach((element, i) => {
    element.querySelector('.taj-dare-haram-playlist-card-1').src = playlistSongs[i].coverPath;
    element.querySelector('.playlist-name').innerHTML = playlistSongs[i].songName;
    element.querySelector(".playlist-artist-name").innerHTML = playlistSongs[i].songArtist
})
//masterplaylist hover
playlistCard.forEach((element) => {
    element.addEventListener('mouseenter', () => {
        element.querySelector('.play-button-playlist-1').style.opacity = '1';
    })
    element.addEventListener('mouseleave', () => {
        element.querySelector('.play-button-playlist-1').style.opacity = '0';
    })
})
//masterplaylist functionalities
masterPlaylist.forEach((element) => {
    element.addEventListener('click', () => {
        currentSection = 2;
        updategif1();
        updategif3();
        updategif4();
        makeAllPlay();
        makeAllPlaylistplay2();
        makeAllPlayRec();
        let clickedplaylistIndex = parseInt(element.id);
        if (playlistIndex !== clickedplaylistIndex) {
            makeAllPlaylistplay();
            playlistIndex = clickedplaylistIndex;
            audioElement.src = `songs/2/${playlistIndex + 1}.mp3`;
            audioElement.play();
            element.src = 'pngs/pause.png'
            masterPlay.src = 'pngs/pause.png'
        } else {
            audioElement.src = `songs/2/${playlistIndex + 1}.mp3`;
            if (audioElement.paused) {
                audioElement.play();
                element.src = 'pngs/pause.png'
                masterPlay.src = 'pngs/pause.png'
            } else {
                audioElement.pause();
                element.src = 'pngs/play.png'
                masterPlay.src = 'pngs/play.png'
            }
        }
        gifElement2.forEach((element) => {
            element.style.opacity = 0;
        });
        gifElement2[playlistIndex].style.opacity = '1';
        playlistCard.forEach((element) => {
            element.addEventListener('mouseleave', () => {
                if (audioElement.paused) {
                    gifElement2[playlistIndex].style.opacity = 0;
                } else {
                    gifElement2[playlistIndex].style.opacity = 1;
                }
            })

        })
        document.querySelector('.show-song-img-1').src = `cover/2/${playlistIndex + 1}.png`;
        document.querySelector('.background-acent').src = `cover/2/${playlistIndex + 1}.png`;
        document.querySelector('.show-song-text-1').innerHTML = playlistSongs[playlistIndex].songName;
        title.innerHTML = playlistSongs[playlistIndex].songName;
        updateGifSection1();
        updateGifSection3();
        updateGifSection4();
    })
})
//Section-3 Applying content
playlistCard2.forEach((element, i) => {
    element.querySelector('.taj-dare-haram-playlist-card-2').src = playlistSong2[i].coverPath;
    element.querySelector('.playlist-name-second').innerHTML = playlistSong2[i].songName;
    element.querySelector('.playlist-artist-name-second').innerHTML = playlistSong2[i].songArtist
})
//masterplaylist2 hover
playlistCard2.forEach((element) => {
    element.addEventListener('mouseenter', () => {
        element.querySelector('.play-button-playlist-2-1').style.opacity = 1;
    })
    element.addEventListener('mouseleave', () => {
        element.querySelector('.play-button-playlist-2-1').style.opacity = 0;
    })
})
//masterplaylist2 functionalities
masterPlaylist2.forEach((element) => {
    element.addEventListener('click', () => {
        currentSection = 3;
        updategif1();
        updategif2();
        updategif4();
        makeAllPlay();
        makeAllPlaylistplay();
        makeAllPlayRec();
        let clickedplaylistIndex2 = parseInt(element.id);
        if (playlistIndex2 !== clickedplaylistIndex2) {
            makeAllPlaylistplay2();
            playlistIndex2 = clickedplaylistIndex2;
            audioElement.src = `songs/3/${playlistIndex2 + 1}.mp3`;
            audioElement.play();
            element.src = 'pngs/pause.png'
            masterPlay.src = 'pngs/pause.png'
        } else {
            audioElement.src = `songs/3/${playlistIndex2 + 1}.mp3`;
            if (audioElement.paused) {
                audioElement.play();
                element.src = 'pngs/pause.png'
                masterPlay.src = 'pngs/pause.png'
            } else {
                audioElement.pause();
                element.src = 'pngs/play.png'
                masterPlay.src = 'pngs/play.png'
            }
        }
        gifElement3.forEach((element) => {
            element.style.opacity = 0;
        })
        gifElement3[playlistIndex2].style.opacity = 1;
        playlistCard2.forEach((element) => {
            element.addEventListener('mouseleave', () => {
                if (audioElement.paused) {
                    gifElement3[playlistIndex2].style.opacity = 0;
                } else {
                    gifElement3[playlistIndex2].style.opacity = 1;
                }
            })
        })

        document.querySelector('.show-song-img-1').src = `cover/3/${playlistIndex2 + 1}.png`;
        document.querySelector('.background-acent').src = `cover/3/${playlistIndex2 + 1}.png`;
        document.querySelector('.show-song-text-1').innerHTML = playlistSong2[playlistIndex2].songName;
        title.innerHTML = playlistSong2[playlistIndex2].songName;
        updateGifSection1();
        updateGifSection2();
        updateGifSection4();
    })
})
//Section-4 Applying content
recSongCard.forEach((element, i) => {
    element.querySelector('.recommanded-card-img').src = recommandedSong[i].coverPath;
    element.querySelector('.recommanded-song-name-1').innerHTML = recommandedSong[i].songName;
    element.querySelector('.recommanded-song-name-1-artist-name').innerHTML = recommandedSong[i].songArtist;
})
//masterplayrec hover
recSongCard.forEach((element) => {
    element.addEventListener('mouseenter', () => {
        element.querySelector('.play-button-recommanded-1').style.opacity = 1;
    })
    element.addEventListener('mouseleave', () => {
        element.querySelector('.play-button-recommanded-1').style.opacity = 0;
    })
})
//masterplayrec functionalities
masterPlayRec.forEach((element) => {
    element.addEventListener('click', () => {
        updategif1();
        updategif2();
        updategif3();
        makeAllPlay();
        makeAllPlaylistplay();
        makeAllPlaylistplay2();
        currentSection = 4;
        clickedRecSongIndex = parseInt(element.id);
        if (recSongIndex !== clickedRecSongIndex) {
            makeAllPlayRec();
            recSongIndex = clickedRecSongIndex;
            audioElement.src = `songs/4/${recSongIndex + 1}.mp3`
            audioElement.play();
            element.src = 'pngs/pause.png';
            masterPlay.src = 'pngs/pause.png'
        } else {
            audioElement.src = `songs/4/${recSongIndex + 1}.mp3`
            if (audioElement.paused) {
                audioElement.play();
                element.src = 'pngs/pause.png';
                masterPlay.src = 'pngs/pause.png'
            } else {
                audioElement.pause();
                element.src = 'pngs/play.png';
                masterPlay.src = 'pngs/play.png'
            }
        }
        gifElement4.forEach((element) => {
            element.style.opacity = 0;
        })
        gifElement4[recSongIndex].style.opacity = 1;
        recSongCard.forEach((element) => {
            element.addEventListener('mouseleave', () => {
                if (audioElement.paused) {
                    gifElement4[recSongIndex].style.opacity = 0;
                } else {
                    gifElement4[recSongIndex].style.opacity = 1;
                }
            })
        })
        document.querySelector('.show-song-img-1').src = `cover/4/${recSongIndex + 1}.png`;
        document.querySelector('.background-acent').src = `cover/4/${recSongIndex + 1}.png`;
        document.querySelector('.show-song-text-1').innerHTML = recommandedSong[recSongIndex].songName;
       title.innerHTML = recommandedSong[recSongIndex].songName;
        updateGifSection1();
        updateGifSection2();
        updateGifSection3();
    })
})