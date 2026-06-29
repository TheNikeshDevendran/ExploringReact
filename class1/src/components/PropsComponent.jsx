import PropTypes from "prop-types";
export function PropsComponent(props){
    return <>
       <p>UserName:{props.name}</p>
       <p>Bio:{props.desc}</p>
    </>
}

PropsComponent.propTypes={
    name:PropTypes.string,
    desc:PropTypes.string
}