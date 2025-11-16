### How to scale Nodejs Server?

- You have two options ;
- vertical and horizontal scaling
#### How to do vertical scaling?
- In nodejs vertical scaling is hard and also JS is single threaded its really hard to scale it 
- but you can do it using worker which uses multiple thread 
- But this is not good approach to scale a Nodejs server. 







```
Why most requests go to the same PID?
Reason 1: Linux does NOT use round-robin load balancing anymore

Before Node.js v6, the cluster module used a built-in round-robin algorithm.

But in modern Linux, Node.js delegates load-balancing to the OS kernel, so the OS decides which worker gets the connection.

Linux kernel uses:

==> "First Accept" Scheduling

Meaning:

The worker that is free first accepts the connection.

The worker with the shortest event loop delay tends to get more requests.

Workers are NOT balanced equally.

So if one worker responds faster, it will get more requests than others.

This is NORMAL behavior.

And there are much more reason.
```