import React from 'react'

export const Header = (props) => {
  
  
  
  const logOutUser = ()=> {
    localStorage.setItem('loggedInUser','')
    props.changeUser('')
    
    //window.location.reload()
  }

 return (
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0 backdrop-blur-xl bg-white/5 border border-white/10  px-4 sm:px-8 py-5 sm:py-6 rounded-2xl shadow-xl">

    <h1 className="text-2xl sm:text-3xl font-light tracking-wide">
      Hello,
      <br className="sm:hidden" />
      <span className="font-semibold bg-linear-to-r from-sky-400 to-purple-500 bg-clip-text text-transparent">
        {props?.data?.firstname || "Admin"} 👋
      </span>
    </h1>

    <button
      onClick={logOutUser}
      className="w-full sm:w-auto
                 bg-linear-to-r from-red-500 to-pink-600 
                 hover:from-red-600 hover:to-pink-700
                 px-5 py-2 rounded-xl font-medium
                 shadow-lg hover:shadow-red-500/30
                 transition-all duration-300 active:scale-95"
    >
      Log Out
    </button>
  </div>
)
}
