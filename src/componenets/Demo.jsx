import React from 'react';
import PropTypes from 'prop-types';
function Demo(props){
    return(
        <div>
            <h1>{props.value}</h1>
        </div>
    );
};

Demo.propTypes={
    value:PropTypes.oneOfType([
PropTypes.number,PropTypes.bool,PropTypes.string
    ]).isRequired
}
export default Demo;