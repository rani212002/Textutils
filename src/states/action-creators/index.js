export const darktheme =(theme)=>{
    console.log("I am darkthemen function getting called",{theme})
    return (dispatch)=>{
        dispatch({
            type: 'dark',
            payload:theme
        })
    }
}
export const lighttheme =(theme)=>{
    console.log("I am lighttheme function getting called",{theme})
    return (dispatch)=>{
        dispatch({
            type: 'light',
            payload:theme
        })
    }
}