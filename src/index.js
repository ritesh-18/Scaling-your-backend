const express =require("express")
const os= require("os")
const cluster=require("cluster")
const cpus=os.cpus().length

// actually this is a cleaner approach to run same code in multipler termial without port conflict
// but it doesnot affect that much on the performance

// Cluster handles multi-core; worker threads handle heavy computation.


if(cluster.isPrimary){
   console.log("primary process id is " , process.pid)

 console.log("no of cups are " , cpus)
//   cluster.schedulingPolicy = cluster.SCHED_RR;  // Round Robin

   for(let i=1; i<=cpus; i++){
    cluster.fork() // it re run the code again 
   }
// we also need to add the logic for restart the cluster(workers) if it went down
   cluster.on('exit', (worker ,code , signal)=>{
    console.log("worker is died ", worker.process.pid)
    console.log("lets fork another worker")
    cluster.fork();
    // but in production level we genrally exit the all process if one died and again pm2 will restart the all server 
    // process.exit()

   })


}else{
    console.log(`new cluster is created with process ${process.pid} id`)
    // create a server
    const app=express();




    app.get("/", (req, res)=>{
     try {
        res.json({
            msg:"hello" , 
            processId:process.pid
        })

     } catch (error) {
        console.log("error ", error)
     }



    }
    )
    app.listen(3001 , ()=>{
        console.log(`server is up of process id ${process.pid}`)
    })



}