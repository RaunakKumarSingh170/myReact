import React from 'react'

const Card = (props) => {
    // console.log(props.user , props.Age)
    
    return (
        

            <div className='card'>
                <img src={props.img} alt="" />
                <h2>{props.user},{props.Age}</h2>
                <p>{props.p}</p>
                <button>View Profile</button>
            </div>

       
    )
}

export default Card