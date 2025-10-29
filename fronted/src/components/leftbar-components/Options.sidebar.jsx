import React from 'react'


function ActiveOption(props){

  let iconProp=`fa-solid ${props.data?.iconname} mr-3`;

  return(<>
  <a href="#" className="flex items-center px-6 py-3 text-indigo-600 bg-indigo-50 border-l-4 border-indigo-600 dark:bg-indigo-900/30">
      <i className={iconProp}></i> {props.data?.optname}
    </a>
  </>);



}

function InactiveOption(props){
    let iconProp=`fa-solid ${props.data?.iconname} mr-3`;
  return (
    <>
        <a href="#" className="flex items-center px-6 py-3 hover:bg-gray-100 dark:hover:bg-gray-700">
              <i className={iconProp}></i> {props.data?.optname}
     </a>
    </>
  )
}




const Option = (props) => {
  console.log(props.data?.active)
  return (
    <>
    {props.data?.active==1 ? <ActiveOption data={props.data}/>:<InactiveOption data={props.data} /> }
    </>
  )
}

export default Option