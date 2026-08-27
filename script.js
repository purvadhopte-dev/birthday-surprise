/* =====================================
   LOVE NOTES
===================================== */

const loveNotes = [

    {
        number: "A LITTLE NOTE · 01",
        text:
        "I notice how you can make me smile without even trying."
    },

    {
        number: "A LITTLE NOTE · 02",
        text:
        "I notice the way you talk about the things you care about. There is something beautiful about seeing you excited."
    },

    {
        number: "A LITTLE NOTE · 03",
        text:
        "I notice how much potential you have. I genuinely believe you can build the life you dream about."
    },

    {
        number: "A LITTLE NOTE · 04",
        text:
        "I notice that even ordinary conversations with you somehow become memories I want to keep."
    },

    {
        number: "A LITTLE NOTE · 05",
        text:
        "I notice how comfortable it feels to be myself around you. And honestly, that means more than you probably know."
    },

    {
        number: "A LITTLE NOTE · 06",
        text:
        "I hope you know that your existence has made my life a little happier, a little warmer, and a lot more special."
    },

    {
        number: "A LITTLE NOTE · 07",
        text:
        "And the biggest thing I never say enough... I am really, really grateful that you are in my life. ❤️"
    }

];


let currentNote = 0;


function nextLoveNote(){

    currentNote++;


    if(currentNote < loveNotes.length){

        const note =
        loveNotes[currentNote];


        const loveNote =
        document.getElementById(
            "loveNote"
        );


        /*
           Restart animation
        */

        loveNote.style.animation =
        "none";


        void loveNote.offsetWidth;


        loveNote.style.animation =
        "noteAppear .6s ease";


        document.getElementById(
            "noteNumber"
        ).innerText =
        note.number;


        document.getElementById(
            "noteText"
        ).innerText =
        note.text;


        /*
           Change button text
        */

        if(currentNote === loveNotes.length - 1){

            document.getElementById(
                "noteButton"
            ).style.display =
            "none";


            document.getElementById(
                "continueButton"
            ).style.display =
            "inline-block";

        }
        else{

            document.getElementById(
                "noteButton"
            ).innerText =
            "Another One ✨";

        }


        createHearts();

    }

}