let emotions = [
    ['😁','😭','😡'],
    ['😡','😎','😭'],
    ['😁','🃏','😎']
];
//Global variables
let firstCell = null; //Stores the first clicked td element
let firstRow = -1;
let firstCol = -1;
let matches = 0;
let attempts = 0;


function playButton(){   
    let html = "<table border=1>"

    for(i = 0; i < emotions.length; i++)
    {
        html += "<tr>"
        for(j = 0; j < emotions[i].length; j++){
            html+=
            `<td onclick="cellClicked(this,${i},${j})">?</td>`   
        }
        html+="</tr>"
    }
    html+= "</table>"

   document.getElementById('grid').innerHTML = html;

   //Reset counters/stats
   firstCell = null;
   firstRow = -1;
   firstCol = -1;
   matches = 0;
   attempts = 0;
   displayStats()
   document.getElementById('message').innerHTML = ''
};

function cellClicked(cell,row,col){
    //"cell" is the actual <td> that was clicked 
    if(cell.innerHTML !== "?"){
        return;
    } //Already revealed the emojis
    cell.innerHTML = emotions[row][col];

    if(firstRow === -1){
        //first click

        firstCell = cell //Stores the first clicked element
        firstRow = row;
        firstCol = col;
        console.log(firstCell,firstRow,firstCol);
        document.getElementById("message").innerHTML = "";
    }else{
       //second click
       attempts++;
    if(emotions[firstRow][firstCol] === emotions[row][col]){
        
        //match - leave both revealed
        matches++;
        document.getElementById("message").innerHTML = "✅ Match Found!"
    } else {
        //No Match Found - Try again
        firstCell.innerHTML = "?"
        cell.innerHTML = "?";
        document.getElementById("message").innerHTML = " ❌ Try Again"
    }
        //reset for next turn
        firstCell = null;
        firstRow = -1;
        firstCol = -1;
        displayStats();
  } 
};

function displayStats(){
    document.getElementById("stats").innerHTML = 
    `Matches: ${matches}  | Attempts: ${attempts}`;
}

