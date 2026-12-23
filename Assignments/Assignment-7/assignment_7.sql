

show databases;
create database assignment_7;
use assignment_7;
create table users
(
user_id	INT	Primary key AUTO_INCREMENT,
name VARCHAR(100) not NULL,
email VARCHAR(150) not null unique,
password VARCHAR(20) Not null,
phone VARCHAR(10),
designation VARCHAR(109) not null,
role varchar(30) not null,
status varchar(20) not null default "ACTIVE"
);

CREATE TABLE courses (
    course_id INT PRIMARY KEY AUTO_INCREMENT,
    course_name VARCHAR(150) NOT NULL,
    description TEXT,
    start_date DATE,
    end_date DATE,
    total_planned_hours INT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'PLANNED'
);

CREATE TABLE modules (
    module_id INT PRIMARY KEY AUTO_INCREMENT,
    course_id INT NOT NULL,
    module_name VARCHAR(150) NOT NULL,
    description TEXT,
    planned_hours INT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',


    FOREIGN KEY (course_id) REFERENCES courses(course_id)
);

show tables;

