Create an HTTP server using only Node.js core modules. The server must run on port 2000 and support the following routes:

GET /updateuser
Append a new visitor entry with the current timestamp to visitors.log.
GET /savelog
Read and return the full content of visitors.log.
Copy Log File
Copy the contents of visitors.log into a new file called backup.log.
GET /clearlog
Clear all contents of visitors.log.
GET /serverinfo
Return system information in JSON format.
