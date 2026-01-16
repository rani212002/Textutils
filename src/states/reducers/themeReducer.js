 const reducer = (state=0,action) =>{
    if(action.type==='dark')
    {
        return 'dark';
    }
    else if(action.type==='light')
    {
        return 'light';
    }
    else
    {
        return state
    }
}

export default reducer;