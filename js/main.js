// Chess pieces
const pieces = {
  'r': '♜','n': '♞','b': '♝','q': '♛','k': '♚','p': '♟',
  'R': '♖','N': '♘','B': '♗','Q': '♕','K': '♔','P': '♙','': ''
};

// Board setup
let board = [
  ['r','n','b','q','k','b','n','r'],
  ['p','p','p','p','p','p','p','p'],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['','','','','','','',''],
  ['P','P','P','P','P','P','P','P'],
  ['R','N','B','Q','K','B','N','R']
];

const cols = ['a','b','c','d','e','f','g','h'];
let turn = 'White'; // Track current turn
let lastMove = null; // To highlight last move

// Draw board
function drawBoard() {
  const table = document.getElementById('chessBoard');
  table.innerHTML = '';

  for(let i=0;i<8;i++){
    const row = document.createElement('tr');

    // Left rank label
    const leftLabel = document.createElement('td');
    leftLabel.textContent = 8-i;
    leftLabel.className='label';
    row.appendChild(leftLabel);

    for(let j=0;j<8;j++){
      const cell = document.createElement('td');
      cell.textContent = pieces[board[i][j]];
      cell.className = (i+j)%2===0?'white':'black';

      // Highlight last move
      if(lastMove){
        const [fromRow,fromCol,toRow,toCol] = lastMove;
        if((i===fromRow && j===fromCol)||(i===toRow && j===toCol)){
          cell.classList.add('highlight');
        }
      }
      row.appendChild(cell);
    }

    // Right rank label
    const rightLabel = document.createElement('td');
    rightLabel.textContent = 8-i;
    rightLabel.className='label';
    row.appendChild(rightLabel);

    table.appendChild(row);
  }

  // Bottom file labels
  const bottomRow = document.createElement('tr');
  bottomRow.appendChild(document.createElement('td'));
  for(let j=0;j<8;j++){
    const cell = document.createElement('td');
    cell.textContent = cols[j];
    cell.className='label';
    bottomRow.appendChild(cell);
  }
  bottomRow.appendChild(document.createElement('td'));
  table.appendChild(bottomRow);

  // Update turn display
  document.getElementById('turn').textContent = turn;
}

// Convert notation to indices
function notationToIndex(pos){
  const col = pos.toLowerCase().charCodeAt(0)-'a'.charCodeAt(0);
  const row = 8-parseInt(pos[1]);
  return [row,col];
}

// Validate basic piece moves
function isValidMove(piece,from,to){
  const [fromRow,fromCol] = from;
  const [toRow,toCol] = to;

  if(!piece) return false; // No piece
  if(turn==='White' && piece.toUpperCase()!==piece) return false; // White's turn
  if(turn==='Black' && piece.toLowerCase()!==piece) return false; // Black's turn

  // Basic move rules (only simple ones for now)
  const dr = toRow-fromRow;
  const dc = toCol-fromCol;
  const absDr = Math.abs(dr);
  const absDc = Math.abs(dc);

  switch(piece.toLowerCase()){
    case 'p': // Pawn
      if(piece==='P') return (dr===-1 && dc===0 && board[toRow][toCol]==='') || 
                              (dr===-1 && absDc===1 && board[toRow][toCol] && board[toRow][toCol].toLowerCase()==='p');
      else return (dr===1 && dc===0 && board[toRow][toCol]==='') || 
                  (dr===1 && absDc===1 && board[toRow][toCol] && board[toRow][toCol].toUpperCase()==='P');
    case 'n': return (absDr===2 && absDc===1)||(absDr===1 && absDc===2);
    case 'b': return absDr===absDc;
    case 'r': return (dr===0 || dc===0);
    case 'q': return (absDr===absDc)||(dr===0||dc===0);
    case 'k': return absDr<=1 && absDc<=1;
    default: return false;
  }
}

// Make move
function makeMove(){
  const input = document.getElementById('moveInput').value.trim();
  if(input.length!==4){ alert('Enter move like e2e4'); return;}

  const from = notationToIndex(input.slice(0,2));
  const to = notationToIndex(input.slice(2,4));

  const piece = board[from[0]][from[1]];

  if(!isValidMove(piece,from,to)){ alert('Illegal move'); return;}

  // Move piece
  board[to[0]][to[1]] = piece;
  board[from[0]][from[1]] = '';

  lastMove = [...from,...to]; // Save last move
  turn = turn==='White'?'Black':'White'; // Switch turn
  drawBoard();
  document.getElementById('moveInput').value='';
}

// Enter key triggers move
document.getElementById('moveInput').addEventListener('keydown',function(event){
  if(event.key==='Enter') makeMove();
});

drawBoard();
