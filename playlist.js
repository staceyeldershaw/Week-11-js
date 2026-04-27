// JS105 Exercise - Stacey Eldershaw

// Task 1 Create a playlist

let playlist = [
    "Bohemian Rhapsody - Queen",
    "Stairway to Heaven - Led Zeppelin",
    "Hotel California - Eagles",
    "Billie Jean - Michael Jackson",
    "Smells Like Teen Spirit - Nirvana",
];

console.log(playlist);
console.log("Number of songs: " + playlist.length);

// Task 2 Add and Remove songs

// Add to end
playlist.push("Imagine - John Lennon");
console.log(playlist);

// Add to start
playlist.unshift("Africa - Toto");
console.log(playlist);

//Remove song from END and log the removed song
let removedSong = playlist.pop();
console.log("Removed song: " + removedSong);
console.log(playlist);


// Task 3 Access by Index

console.log("First song: " + playlist[0]);
console.log("Last Song: " + playlist[playlist.length - 1]);

// Task 4 Search the Playlist

let songToFind = "Hotel California - Eagles";
console.log(songToFind + " is in the playlist: " + playlist.includes(songToFind));

// Task 5 Use .find() with the arrow function

let longTitle = playlist.find((song) => song.length > 10);
console.log(longTitle || "None found");

// BONUS - Find song containing a specific word

let wordToFind = "Heaven";
let songWithWord = playlist.find((song) => song.includes(wordToFind));
console.log(songWithWord ||  "No song found with the word '" + wordToFind + "'");