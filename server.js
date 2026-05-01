


const http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");

const PORT = 2000;
const logFile = path.join(__dirname, "visitors.log");
const backupFile = path.join(__dirname, "backup.log");

if (!fs.existsSync(logFile)) {
    fs.writeFileSync(logFile, "");
}

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

   
    if (method === "GET" && url === "/updateuser") {
        const currentTime = new Date().toLocaleString();
        const logEntry = `Visitor at: ${currentTime}\n`;

        fs.appendFile(logFile, logEntry, (err) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                return res.end("Error writing to log file");
            }

            res.writeHead(200, { "Content-Type": "text/plain" });
            res.end("Visitor added successfully");
        });
    }

   
    else if (method === "GET" && url === "/savelog") {
        fs.readFile(logFile, "utf8", (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                return res.end("Error reading log file");
            }

            fs.writeFile(backupFile, data, (copyErr) => {
                if (copyErr) {
                    res.writeHead(500, { "Content-Type": "text/plain" });
                    return res.end("Error creating backup file");
                }

                res.writeHead(200, { "Content-Type": "text/plain" });
                res.end(data || "Log file is empty");
            });
        });
    }

    else if(method==="GET" && url==="/clearlog"){
 fs.writeFile(logFile,"",(err)=>{})
        fs.writeFile(logFile, "", (err) => {
           
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                return res.end("Error clearing log file");
            }

            res.writeHead(200, { "Content-Type": "text/plain" });
            res.end("Log cleared successfully");
        });
    }

        else if(method==="GET" && url==="/serverinfo"){
            const info={
                hostname:os.hostname(),
                platform:os.platform(),
                architecture:os.arch(),
                cpuCores=os.cpus().length,
                freeMemory:os.freemem(),
                totalMemory:os.totalmem(),
                uptime:os.uptime()
        
        };
         res.writeHead(200,{"content-Type":"application/json"});
         res.end(JSON.stringify(info,null,2));
    }

    else{
        res.writeHead(404,{"content-Type":"text/plain"});
        res.end("route not found");
    }
});

server.listen(PORT,()=>{
    console.log('server running at {PORT');
})
