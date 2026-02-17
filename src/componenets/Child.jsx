import React from 'react';
import PropTypes from 'prop-types';

function Child (props){
    return(
        <div>
<h1>{props.children}</h1>
        </div>
    );
};

Child.propTypes={
    children:PropTypes.node
};


export default Child;