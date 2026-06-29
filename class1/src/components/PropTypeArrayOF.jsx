import PropTypes from "prop-types";

export function PropTypeArrayOF(props){
    const {contactInfo}=props;
 return <>
   <h1>Handling ProptypeArrayOf </h1>
   <ol>
    {contactInfo.map((info,index)=>(<li key={index}>{info.name} <br /> {info.mob} </li>))}
   </ol>
 </>
}

PropTypeArrayOF.propTypes={
    contactInfo:PropTypes.arrayOf(
        PropTypes.shape({
            name:PropTypes.string,
            mob:PropTypes.string
        })
    )
}