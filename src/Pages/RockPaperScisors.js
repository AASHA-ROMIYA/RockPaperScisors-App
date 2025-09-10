import React, { useState } from 'react';
import rock from '../images/rock-emoji.png';
import paper from '../images/paper-emoji.png';
import scisor from '../images/scisors-emoji.png';
import './RockPaperScisors.css';

export function RockPaperScisors() {
    const images = {
        'rock': rock,
        'paper': paper,
        'scisor': scisor
    };

    const [user, setUser] = useState('');
    const [computer, setComputer] = useState('');
    const [userImage, setUserImage] = useState(null);
    const [computerImage, setComputerImage] = useState(null);
    const [win, setWin] = useState(0);
    const [lose, setLoss] = useState(0);
    const [tie, setTie] = useState(0);
    const [result, setResult] = useState('');
    const comChoice = ['rock', 'paper', 'scisor'];

    const handleImagesInput = (user, computer) => {
        setComputerImage(images[computer]);
        setUserImage(images[user]);
    };

    const handleRock = () => {
        setUser('rock');
        const computerimg = Math.floor(Math.random() * 3);
        const computerChoice = comChoice[computerimg];
        setComputer(computerChoice);
        handleImagesInput('rock', computerChoice);

        if (computerChoice === "rock") {
            setResult('Tie');
            setTie(prev => prev + 1);
        } else if (computerChoice === "scisor") {
            setResult('You Win');
            setWin(prev => {
                const newWin = prev + 1;
                if (newWin >= 5) {
                    setResult("You  Win Total match by " + (newWin - lose) + "!!");
                    handleReset();
                } else {
                    setResult('You Win');
                }
                return newWin;
            });

        } else {
            setResult('You Lost');
            setLoss(prev => {
            const newLose = prev + 1;
            if (newLose >= 5) {
                setResult("You lost the match by " + (newLose - win));
                handleReset();
            } else {
                setResult('You Lost');
            }
            return newLose;
            });
        }
    };

    const handlePaper = () => {
        const computerimg = Math.floor(Math.random() * 3);
        const computerChoice = comChoice[computerimg];
        setComputer(computerChoice);
        setUser('paper');
        handleImagesInput('paper', computerChoice);

        if (computerChoice === "paper") {
            setResult('Tie');
            setTie(prev => prev + 1);
        } else if (computerChoice === "rock") {
            setResult('You Win');
            setWin(prev => {
                const newWin = prev + 1;
                if (newWin >= 5) {
                    setResult("You  Win Total match by " + (newWin - lose) + "!!");
                    handleReset();
                } else {
                    setResult('You Win');
                }
                return newWin;
            });

        } else {
            setResult('You Lost');
            setLoss(prev => {
            const newLose = prev + 1;
            if (newLose >= 5) {
                setResult("You lost the match by " + (newLose - win));
                handleReset();
            } else {
                setResult('You Lost');
            }
            return newLose;
        });
        }
    };

    const handleScisors = () => {
        setUser('scisor');
        const computerimg = Math.floor(Math.random() * 3);
        const computerChoice = comChoice[computerimg];
        setComputer(computerChoice);
        handleImagesInput('scisor', computerChoice);

        if (computerChoice === "scisor") {
            setResult('Tie');
            setTie(prev => prev + 1);
        } else if (computerChoice === "paper") {
            setResult('You Win');
            setWin(prev => {
                const newWin = prev + 1;
                if (newWin >= 5) {
                    setResult("You  Win Total match by " + (newWin - lose) + "!!");
                    handleReset();
                } else {
                    setResult('You Win');
                }
                return newWin;
            });
        } else {
            setResult('You Lost');
            setLoss(prev => {
            const newLose = prev + 1;
            if (newLose >= 5) {
                setResult("You lost the match by " + (newLose - win));
                handleReset();
            } else {
                setResult('You Lost');
            }
            return newLose;
        });
        }
    };

    const handleReset = () => {
        setWin(0);
        setTie(0);
        setLoss(0);
    };

    return (
        <div className="container">
            <h1>Rock Paper Scisors</h1>
            <button className="btn1" onClick={handleRock}>
                <img src={rock} alt="" />
            </button>
            <button className="btn2" onClick={handlePaper}>
                <img src={paper} alt="" />
            </button>
            <button className="btn3" onClick={handleScisors}>
                <img src={scisor} alt="" />
            </button>
            <h3>{result}</h3>
            <br />
            <span className="icon1">
                You : {userImage === null ? '' : <img src={userImage} alt="" />}
                &nbsp;Computer: {computerImage === null ? '' : <img src={computerImage} alt="" />}
            </span>
            <br /><br /><br />
            Wins: <span className="win">{win}</span>
            &nbsp;Lose: <span className="lose">{lose}</span>
            &nbsp;Tie: <span className="tie">{tie}</span>
            <br/><br/>
            <button className="reset" onClick={handleReset}>
                Reset
            </button>
        </div>
    );
}
