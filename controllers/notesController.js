
export const getNotes = (req,res)=>{
    res.status(200).json({'message':'Get all Notes'})
}

export const createNote = (req,res)=>{
    res.status(200).json({'message':'Created'})
}

export const updateNote = (req,res)=>{
    res.status(200).json({'message':`Updated ${req.params.id}`})
}

export const deleteNote = (req,res)=>{
    res.status(200).json({'message':`Deleted ${req.params.id}`})
}

export const getNote = (req,res)=>{
    res.status(200).json({'message':`Get ${req.params.id}`})
}