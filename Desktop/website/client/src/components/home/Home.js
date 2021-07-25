
/* eslint-disable */

import React, { useEffect, useState } from 'react'
import { compose } from 'redux';
import { withStyles, createStyles } from '@material-ui/core';
import NavTabs from './../NavTabs';
import Logo from './../Logo';
import Header from './../header/Header';

export default function Home(){
    return (
        <>
            <html>
                <div>
                    <Logo></Logo>
                    <Header></Header>
                </div>
            </html>
        </>
    );
}