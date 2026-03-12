
const fs=require('fs')
const path=require('path')

//1. Write a function that logs the current file path and directory. (0.5 Grade)
//• Output Example:{File:“/home/user/project/index.js”, Dir:“/home/user/project”}
function Filepath(){
    console.log("directory:   ",__dirname,"   file path:  ",__filename)
}
Filepath()

//2. Write a function that takes a file path and returns its file name. (0.5 Grade)
//• Input Example: /user/files/report.pdf
//• Output Example:"report.pdf"

function Filepath2(filepath){
   let file=path.basename(filepath)
   console.log(file)

}
Filepath2("/user/files/report.pdf")

//3. Write a function that builds a path from an object (0.5 Grade)
//• Input Example: { dir: "/folder", name: "app", ext: ".js"}
//• Output Example: “/folder/app.js”
function join(obj){
    let file=path.format(obj)
    console.log(file)
}
join({ dir: "/folder", name: "app", ext: ".js"})

//4. Write a function that returns the file extension from a given file path. (0.5 Grade)
//• Input Example: /docs/readme.md"
//• Output Example: “.md”
function extension(namefile){
    let file=path.extname(namefile)
    console.log(file)
}
extension("/docs/readme.md")

//5. Write a function that parses a given path and returns its name and ext. (0.5 Grade)
//• Input Example: /home/app/main.js
//• Output Example: { Name: “main”, Ext: “.js” }
function parse(namefile){
    let file=path.parse(namefile)
    let {name,ext}=file
    return {name,ext}
}
console.log(parse("/home/app/main.js"))

// 6. Write a function that checks whether a given path is absolute. (0.5 Grade)
// • Input Example: /home/user/file.txt
// • Output Example: true
function absolute(namefile){
    let file=path.isAbsolute(namefile)
    return file
}
console.log(absolute("/home/user/file.txt"));

// 7. Write a function that joins multiple segments (0.5 Grade)
// • Input:"src","components", "App.js"
// • Output Example: src/components/App.js

function joins(...namefile){
    let file=path.join(...namefile)
    return file
}
console.log(joins("src","components","App.js"));

// 8. Write a function that resolves a relative path to an absolute one. (0.5 Grade)
// • Input Example: ./index.js
// • Output Example: /home/user/project/src/index.js

function resolve(namefile){
    let file=path.resolve(namefile)
    console.log(file)
}
resolve("./index.js")

// 9. Write a function that joins two paths. (0.5 Grade)
// • Input Example: /folder1, folder2/file.txt
// • Output Example: /folder1/folder2/file.txt

function join2paths(path1,path2){
    return path.join(path1,path2)
}
console.log(join2paths( "/folder1","folder2/file.txt"))

// 10. Write a function that deletes a file asynchronously. (0.5 Grade)
// • Input Example: /path/to/file.txt
// • Output Example: The file.txt is deleted.

function deletefile(namefile){
    fs.unlink(namefile,(err)=>{
        if(err){
            return err
        }else{
            console.log(`the file ${path.basename(namefile)} is deleted`)
        }
    })

}
deletefile("file.txt")

// 11. Write a function that creates a folder synchronously. (1 Grade)
// • Output Example: “Success”

function createfolder(folderpath){
   if(!fs.existsSync(folderpath)) {
    fs.mkdirSync(folderpath)
          console.log("success")
   }else{
    console.log("file is existed")
   }
   
}
createfolder("src")

// 12. Create an event emitter that listens for a "start" event and logs a welcome message. (0.5 Grade)
// • Output Example: Welcome event triggered!
 const {EventEmitter}=require('events')
let event=new EventEmitter()

 event.on("start",()=>{
    console.log("Welcome event triggered!")
})
event.emit("start")
// 13. Emit a custom "login" event with a username parameter. (0.5 Grade)
// • Input Example:"Ahmed"
// • Output Example: “User logged in: Ahmed”

event.on("login",(custom)=>{
    console.log(`user logged in : ${custom}`)
})
event.emit("login","Ahmed")

// 14. Read a file synchronously and log its contents. (1 Grade)
// • Input Example:"./notes.txt"
// • Output Example: the file content => “This is a note.”

let file=fs.readFileSync("./notes.txt","utf-8")
console.log(file)

// 15. Write asynchronously to a file. (1 Grade)
// • Input: path:"./async.txt", content:"Async save"

fs.writeFile("./async.txt","Async save",(err)=>{
    if(err){
        return err
    }else{
        console.log("file is saved")
    }
})
// 16. Check if a directory exists. (0.5 Grade)
// • Input Example: "./notes.txt"
// • Output Example: true

console.log(fs.existsSync("./notes.txt"))
// 17. Write a function that returns the OS platform and CPU architecture. (0.5 Grade)
// • Output Example: {Platform: “win32”, Arch: “x64”}
const os = require('os')
console.log(os.platform())
console.log(os.arch())
