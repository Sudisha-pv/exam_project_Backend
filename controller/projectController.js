const projects = require('../models/projectSchema');

exports.addprojectAPI=async(req,res)=>{
  console.log("inside add projectAPI");
  
  const {title,language,github,website,overview} = req.body
  const projectImg = req.file.filename//from multetmedia
  const userId = req.payload //from jwt middleware
  console.log(projectImg);
  
  console.log({title,language,github,website,overview,userId});
  

try {
  const project = await projects.findOne({github})
  if(project){
    res.status(401).json("project already exsting")
  }
  else{
    const newProject = new projects({title,language,github,website,overview,projectImg,userId})
    await newProject.save()
    res.status(200).json(newProject)

  }
} catch (error) {
  res.status(406).json("error",err)
}
}