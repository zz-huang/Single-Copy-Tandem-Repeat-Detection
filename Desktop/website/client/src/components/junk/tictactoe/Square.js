/* eslint-disable */

import Button from 'react-bootstrap/Button'

const Square = ({
    value,
    onClick,
    ...props
}) => {
    console.log('zoe in square',value, props);
    return (
        <button className="square" onClick = {() =>{ onClick(); console.log(`onClick for square ${value}`)}}>
        {value} 
        </button>
    );  
};
export default Square