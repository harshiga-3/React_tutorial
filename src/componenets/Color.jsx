import React from 'react';
import PropTypes from 'prop-types';
function Color(props){
    const {colour}=props
    return(
        <div>
<h1 style={{backgroundColor:colour}}>hello world</h1>
        </div>
    );
};

Color.propTypes={
    colour:PropTypes.oneOf([
        "red","green","blue"
    ]).isRequired
};


export default Color;