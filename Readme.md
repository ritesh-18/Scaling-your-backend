### How to scale Nodejs Server?

- You have two options ;
- vertical and horizontal scaling
#### How to do vertical scaling?
- In nodejs vertical scaling is hard and also JS is single threaded its really hard to scale it 
- but you can do it using worker which uses multiple thread 
- But this is not good approach to scale a Nodejs server. 







```
Why most requests go to the same PID? // when we have created clusters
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

- What is warm pool machines ?
- ready to pick up request.



-  Node is built for I/O intensive task , You should avoid if the task is heavy cpu intensive. 




### What is ASG(auto scaling groups)?
- AWS provides a feature called Auto Scaling Groups, which allows you to automatically scale the number of EC2 (Elastic Compute Cloud) instances based on demand. This ensures that your application can handle varying loads without manual intervention.
- How to enable this things ?
- manually , gui , some logics
- But to do ASG in aws you required alots of things to config.
    - Creating EC2 `instance`
    - Creating an `Image` of above instance
    -  We required to create a `target group`: what it does? it is used to attach the machine with load balaner (instead of exposing the ip address in AWS we generally use target group name to add into lb instead of IPs)
    - While creating a ASG we need to attach this target groups with the load balancer.
    - Creating a security group and adding and editing `inbound` rules like adding port no for (SSH -> access locally ) , and port no (3000) for accessing the api.
    - Creating a `Launch templates` for adding more stuff related to the projects(image , more security related info , adding user-data info, etc)
    - And then launch the templates , now you can access this templates in your ASG section to launch ASG , in ASG you have some options like 
    - No of default instance : 3 , Min No of Instances: 4  , Max No of Instances: 10 , so your ASG scale up from 3--->4--->10 according to the requirements.
- Elastic Beanstalk is AWS’s fully managed service that deploys and runs your application automatically.    
- You can all of this things using beanstalk, it gives the same benifits without doing all of the above things.

- Once the ASG has been created , now you need to check the lb(load balancer) is working or not , sometime it would not work because the target groups has been by default map with port no 80, so we need to add two more port no [3000 , 443] then only you can able to hit the backend.




### What is spot fleet ?
- Some of the comapnies are using this method for handling the request , in this methopd they are renting the machines which are not use by the vendors(it is like some vendors have purchased the machines but the machines are idle for some time and that free time is used by the diff vendors who has purchased the spot feet machines )  

- The above explanation is not correct and most of time people thinks like that only but the real explanation of this thing is :
    - Spot Fleet is a collection of Amazon EC2 Spot Instances (and optionally On-Demand Instances) that AWS launches and manages to maintain a desired target capacity. Spot Instances are unused EC2 capacity offered by AWS at up to 90% lower cost. Since these machines can be reclaimed by AWS anytime, Spot Fleet automatically replaces interrupted instances with new ones to maintain capacity. Companies use Spot Fleet to process large-scale workloads at very low cost.
    ```
    Spot Instances (and Spot Fleet) use EC2 capacity that is:

    Not currently being used by any customer, AND

    Not reserved for Reserved Instance customers, AND

    Not required by On-Demand customers

    These machines belong to AWS, but they are idle at the moment.
   ```
- This spot machines are not relaible, generally companies dont use this machines (bcoz of having no reliablilty).





### Lets talk about Indexing ,  Sharding , Normalization
- Indexing is a crucial technique in database management that significantly improves query performance. This section will guide you through the process of creating a PostgreSQL database, inserting dummy data, and observing the impact of indexing on query performance.

![alt text](image.png)

- Create two table user and posts
```
CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255)
);

CREATE TABLE posts (
    post_id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    image VARCHAR(255),
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);


```

- Insert dummy data 
```
DO $$
DECLARE
    returned_user_id INT;
BEGIN
    -- Insert 5 users
    FOR i IN 1..5 LOOP
        INSERT INTO users (email, password, name) VALUES
        ('user'||i||'@example.com', 'pass'||i, 'User '||i)
        RETURNING user_id INTO returned_user_id;

        FOR j IN 1..500000 LOOP
            INSERT INTO posts (user_id, title, description)
            VALUES (returned_user_id, 'Title '||j, 'Description for post '||j);
        END LOOP;
    END LOOP;
END $$;


```

- How to analyze your query 
```
Explain Analyze <your-query>

```
- How to create a index?
- We need to see the constarints based on that only we will create an `index`

```
create index <index_name_should_be_unique> on <table_name> (<constraints>);
```
- Below is the example of `Index`





```
SELECT * FROM registry.posts
ORDER BY post_id ASC 
 Explain Analyze select * from registry.posts where user_id=3;
-- create index idx_user_id on registry.posts (user_id);
CREATE INDEX idx_user_id ON registry.posts (user_id);

```