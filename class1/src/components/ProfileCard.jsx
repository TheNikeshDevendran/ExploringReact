const userData=[{
    status:true,
    img:'images/image.png',
    name:'Mike',
    role:'FSD',
    skills:['a','b','c']
},

{
    status:false,
    img:'images/image.png',
    name:'Mike',
    role:'FSD',
    skills:['a','b','c']
},

{
    status:true,
    img:'images/image.png',
    name:'Mike',
    role:'FSD',
    skills:['a','b','c']
},,]
function User(props){
return <div id="Profile-container">
 <span className= {props.status? " UserStatus online":" UserStatus offline"}>Online</span>
 <img src={props.img} className="profile_img"></img>
 <h3 className="UserName">FullName:{props.name}</h3>
 <p className="UserRole">Role:FSD</p>
 <div className="button">
   <button>Message</button> 
   <button>Follow</button>
 </div>
 <div className="skills" >
    <h6>Skills</h6>
    <ul>
     {props.skills.map((skill,index)=>(<li key={index}>{skill}</li>))}
    </ul>
 </div>
</div>
}
export function Profile(){
    return userData.map((users,index)=>(
        <User key={index}
        name={users.name}
         status={users.status}
         img={users.img}
         role={users.role}
         skills={users.skills}

        />
    ))
}
