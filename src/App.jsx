import { Divider, Button, Tooltip, addToast } from "@heroui/react";
import paragraphs from './assets/data.js';
import { useEffect, useState, useRef } from "react";

function App() {

   const constantTime = 60; // The Time With Seconds => 60-s => 1-mn.

   const [index, setIndex] = useState(0);
   const [text, setText] = useState('');
   const [currentLetterIndex, setCurrentLetterIndex] = useState(0);
   const [endGame, setEndGame] = useState(false);
   const [startGame, setStartGame] = useState(false);
   const [lettersClicked, setLettersClicked] = useState([]);
   const [timer, setTimer] = useState(constantTime);
   const [correctLetter, setCorrectLetter] = useState(0);
   const [wrongLetter, setWrongLetter] = useState(0);

   const endGameRef = useRef(false);
   const startGameRef = useRef(false);
   const timerRef = useRef(null);


   // Set The Paragraph.
   useEffect(() => {
      setText(paragraphs[index]);
   }, [index]);

   // Handle End Game
   useEffect(() => {
      endGameRef.current = endGame;
   }, [endGame]);

   useEffect(() => {
      if (timer === 0) {
         setEndGame(true);
         setStartGame(false);
         addToast({
            title: "Finish : Time Over",
            description: "The time has been over",
            timeout: 3000,
            shouldShowTimeoutProgress: true,
         });
      }
   }, [timer])

   useEffect(() => {
      if (startGame) {
         timerRef.current = setInterval(() => {
            setTimer((prev) => {
               if (prev > 0) return prev - 1;
               clearInterval(timerRef.current); // stop timer at 0
               return 0;
            });
         }, 1000);

         return () => clearInterval(timerRef.current); // cleanup on unmount
      }
   }, [startGame]);



   // Handle Click Key
   useEffect(() => {
      window.addEventListener('keypress', handleClickKey);
      return () => window.removeEventListener('keypress', handleClickKey);
   }, []);

   // Handle Correct And Wrong Clicks
   useEffect(() => {
      let correct = 0;
      let wrong = 0;

      lettersClicked.forEach((letter, index) => {
         if (text[index] === letter) {
            correct++;
         } else {
            wrong++;
         }
      });

      setCorrectLetter(correct);
      setWrongLetter(wrong);
   }, [lettersClicked, text]);

   const handlePlayAgain = () => {

      if (index < (paragraphs.length - 1)) {
         setIndex((prev) => prev + 1);
         setText(paragraphs[index]);
         setCurrentLetterIndex(0);
         setEndGame(false);
         setStartGame(false);
         setLettersClicked([]);
         setTimer(constantTime);
         setCorrectLetter(0);
         setWrongLetter(0);

         addToast({
            title: "Start : New Game",
            description: "You Have " + constantTime + 's',
            timeout: 3000,
            shouldShowTimeoutProgress: true,
         });

      }

   }


   // Handle Start Game
   useEffect(() => {
      startGameRef.current = startGame;
   }, [startGame]);

   const handleClickKey = (e) => {
      if (endGameRef.current) return;
      setStartGame(true);

      const key = e.key;

      setCurrentLetterIndex((prev) => prev + 1);
      setLettersClicked((prevLetters) => [...prevLetters, key]);
   };

   useEffect(() => {
      const paragraph = paragraphs[index];

      if (currentLetterIndex >= paragraph.length) {
         clearInterval(timerRef.current);
         setEndGame(true);
         addToast({
            color: 'success',
            title: "Finish : You Won",
            description: "you finished all the words",
            timeout: 3000,
            shouldShowTimeoutProgress: true,
         });
      }
   }, [currentLetterIndex, index, addToast]);

   const textArray = text.split('');

   const textElements = textArray.map((letter, index) => {

      let className = '';

      if (index === currentLetterIndex) {
         className += 'cursor animate-pulse ';
      }

      if (lettersClicked[index]) {
         className += (textArray[index] === lettersClicked[index])
            ? 'text-green-600 font-semibold'
            : 'text-red-600 font-semibold';
      }

      return (
         <span
            key={index}
            className={className}
         >
            {letter}
         </span>

      )
   })

   return (
      <div className="game-container shadow-lg">
         <div className="paragraph-area border p-3 rounded-md">
            <div className="paragraph">
               {textElements}
            </div>

            <Divider className="my-3" />

            <div className="flex items-center justify-between">

               <div className="flex gap-2">
                  <div className="flex items-center gap-1 border-r-2 pr-3 border-gray-300">
                     <span className="text-gray-400 text-sm">Time Left :</span>
                     <span className="font-semibold text-sm">{timer} s</span>
                  </div>
                  <div className="flex items-center gap-1 border-r-2 pr-3 border-gray-300">
                     <Tooltip content="Wrong Characters" color="foreground" placement="bottom" showArrow>
                        <span className="text-gray-400 text-sm">Mistakes :</span>
                     </Tooltip>
                     <span className="font-semibold text-sm">{wrongLetter}</span>
                  </div>
                  <div className="flex items-center gap-1 border-r-2 pr-3 border-gray-300">
                     <Tooltip content="Words Per Minute" color="foreground" placement="bottom" showArrow>
                        <span className="text-gray-400 text-sm">WPM :</span>
                     </Tooltip>
                     <span className="font-semibold text-sm">
                        {(constantTime / 60) > 0
                           ?
                           Math.round((correctLetter / 5) / (constantTime / 60))
                           :
                           0}
                     </span>
                  </div>
                  <div className="flex items-center gap-1">
                     <Tooltip content="Correct Characters" color="foreground" placement="bottom" showArrow>
                        <span className="text-gray-400 text-sm">CPM :</span>
                     </Tooltip>
                     <span className="font-semibold text-sm">{correctLetter}</span>
                  </div>
               </div>

               {endGame
                  ?
                  <Button color="primary" size="sm" onPress={handlePlayAgain}> Try Again </Button>
                  :
                  ''
               }

            </div>

         </div>
      </div>
   )
}

export default App;