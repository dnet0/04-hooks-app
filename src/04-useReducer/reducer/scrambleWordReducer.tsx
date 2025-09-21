export interface ScrambleWordsState{
    words: string[];
    currentWord: string;
    scrambledWord: string;
    guess: string;
    points: number;
    errorCounter: number;
    maxAllowErrors: number;
    skipCounter: number;
    maxSkips: number;
    isGameOver: boolean;
    total_words: number;
}

export const GAME_WORDS = [
  'REACT',
  'JAVASCRIPT',
  'TYPESCRIPT',
  'HTML',
  'ANGULAR',
  'SOLID',
  'NODE',
  'VUEJS',
  'SVELTE',
  'EXPRESS',
  'MONGODB',
  'POSTGRES',
  'DOCKER',
  'KUBERNETES',
  'WEBPACK',
  'VITE',
  'TAILWIND',
];

// Esta función mezcla el arreglo para que siempre sea aleatorio
const shuffleArray = (array: string[]) => {
  return array.sort(() => Math.random() - 0.5);
};

// Esta función mezcla las letras de la palabra
const scrambleWord = (word: string = '') => {
  return word
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('');
};


export type ScrambleAction = 
    {type: 'UPDATE_GUESS', payload: string}
    | {type: 'SUBMIT_SCRAMBLE'}
    | {type: 'SKIP_SCRAMBLE'}
    | {type: 'PLAY_AGAIN_SCRAMBLE', payload: ScrambleWordsState }

export const getInitialStateScramble = (): ScrambleWordsState => {
    const shuffleWords = shuffleArray([...GAME_WORDS]);

  return {
    words: shuffleWords,
    currentWord: shuffleWords[0],
    scrambledWord: scrambleWord(shuffleWords[0]),
    guess: '',
    points: 0,
    errorCounter: 0,
    maxAllowErrors: 3,
    skipCounter: 0,
    maxSkips: 3,
    isGameOver: false,
    total_words: GAME_WORDS.length
  }
}

export function scrambleWordReducer(state: ScrambleWordsState, action: ScrambleAction): ScrambleWordsState{
    const { guess, 
        currentWord, 
        points, 
        words, 
        errorCounter, 
        maxAllowErrors,
        skipCounter} = state;

    switch(action.type){
        case 'UPDATE_GUESS':{
            return {
                ...state, 
                guess: action.payload
            }
        }
        case 'SUBMIT_SCRAMBLE':{
             console.log('Intento de adivinanza:', guess, currentWord);
         
             if(guess === currentWord){
                const newWords = words.slice(1);
                const newWord = newWords[0];

               return {
                ...state,
                points: points + 1,
                guess: '',
                words: words.slice(1),
                currentWord: newWord,
                scrambledWord: scrambleWord(newWord)
               }
             }else{               
                const newErrorCounter = errorCounter + 1;

                return{
                    ...state,
                    errorCounter: newErrorCounter,
                    isGameOver: newErrorCounter >= maxAllowErrors
                }
             }   
        }
        case 'SKIP_SCRAMBLE':{
            const newWords = shuffleArray(words.slice(1));

            return{
                ...state,
                skipCounter: skipCounter + 1,
                currentWord: newWords[0],
                scrambledWord: scrambleWord(newWords[0])
            }
        }
        case 'PLAY_AGAIN_SCRAMBLE':{
            return action.payload
        }
        default:
            return state;
    }
}

function setWords(newWords: string[]) {
    throw new Error('Function not implemented.');
}
