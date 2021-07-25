/* eslint-disable */

import React, { useEffect, useState } from 'react'
import { compose } from 'redux';
import { withStyles, createStyles } from '@material-ui/core';
import './../css/green.css';

const styles = {
    text: {
        backgroundColor: '#c5d3cd',
        color: 'red'
    }
};

export default function Logo(){
    return (
        <>
        <div>
            <p>Fine Lines by Zoe</p>
        </div>
        </>
    );
}