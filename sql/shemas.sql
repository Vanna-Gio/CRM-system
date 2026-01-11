create database crm_system
USE crm_system

create table users(
	id int auto_increment primary key,
    name varchar(100) not null,
    email varchar(100) not null unique,
    password varchar(225) not null,
    role ENUM ('admin' , 'staff' ) default 'staff' ,
    create_at timestamp default current_timestamp 
);
CREATE TABLE customers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  phone VARCHAR(20),
  address VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
select * from	customers;
select * from users;