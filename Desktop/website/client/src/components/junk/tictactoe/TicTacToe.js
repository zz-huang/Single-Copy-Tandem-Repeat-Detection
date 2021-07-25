
/* eslint-disable */

import React, { useEffect, useState } from 'react'
import { compose } from 'redux';
import { withStyles, createStyles } from '@material-ui/core';
import Square from './Square'

/*
PLAYERS: X, O
TAKE TURNS: CLICK ON A BUTTON -> SET VALUE TO PLAYER
    once clicked, cannot click again -> dirty ? nothing : setPlayer
Combos to win: 
    -dfs ? 
    -preset combos

*/
const PLAYERS = {x:['X', 'O'],o:['O', 'X']};
const WIN_COMBOS = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,4,8],
    [6,4,2],
    [0,3,6],
    [1,4,7],
    [2,5,8]
];

const TicTacToe = () => {
    const [player, setPlayer] = useState(PLAYERS.x);
    const renderSquare = (i) => {
        setPlayer[player[1]];
        console.log('player',player);
        return <Square value={player[1]} />;
    }
    const status = `Next player: ${player[0]}`;

    return (
        <div>
            <div className="status">{status}</div>
            <div className="board-row">
                {renderSquare(0)}
                {renderSquare(1)}
                {renderSquare(2)}
            </div>
            <div className="board-row">
                {renderSquare(3)}
                {renderSquare(4)}
                {renderSquare(5)}
            </div>
            <div className="board-row">
                {renderSquare(6)}
                {renderSquare(7)}
                {renderSquare(8)}
            </div>
        </div>
    );

}

export default (TicTacToe);