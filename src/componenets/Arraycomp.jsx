import React from 'react';
import PropTypes from 'prop-types';
function Arraycomp(props){
    const {items}=props;
    
    return(
        <div>
<ul>
    {items.map((val) => (
        <li key={val.id}>{val.data}</li>
    ))}

</ul>

        </div>
    )
}

Arraycomp.propTypes={
    items:PropTypes.arrayOf(
        PropTypes.shape({
            id:PropTypes.number.isRequired,
            data:PropTypes.string.isRequired,
 } )
    ).isRequired
}

export default Arraycomp;