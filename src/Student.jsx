import React from 'react';

import PropTypes from 'prop-types';

function Student(props)
{
    return(
        <div className="stud">
            <table>
                <tr>
                <th>Name:</th>
                <td>{props.name}</td>
                </tr>
                <tr>
                    <th>Age:</th>
                    <td>{props.age}</td>
                </tr>
                <tr>
                    <th>isMarried:</th>
                    <td>{props.ismar==true?"yes":"no"}</td>
                </tr>

            </table>


        </div>
    );
};


Student.propTypes={
    name:PropTypes.string,
    age:PropTypes.number,
    ismar:PropTypes.bool
};

Student.defaultProps={
    name:"vinayaga",
    age:0,
    ismar:"no"
}
export default Student;


