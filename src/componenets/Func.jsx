import React from 'react';

import PropTypes from 'prop-types';

function Func(props){
    const {handleclick}=props;
    return(
        <div>
            <button onClick={handleclick}>click</button>
        </div>
    );
};

export default Func;