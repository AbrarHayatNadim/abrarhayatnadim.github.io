window.SCHOOL_SQL = "-- School database used on the HSC Chapter 6 page (run: sqlite3 school.db < school.sql)\nCREATE TABLE student (name TEXT, class INTEGER, roll INTEGER, section TEXT);\nINSERT INTO student (name, class, roll, section) VALUES ('Mizanur Rahman', 9, 3, 'morning');\nINSERT INTO student (name, class, roll, section) VALUES ('Mosharraf Hossain', 9, 4, 'morning');\nINSERT INTO student (name, class, roll, section) VALUES ('David Pandey', 9, 2, 'morning');\nINSERT INTO student (name, class, roll, section) VALUES ('Promila Ghosh', 8, 2, 'day');\nINSERT INTO student (name, class, roll, section) VALUES ('Bazlur Rahman', 8, 1, 'day');\nINSERT INTO student (name, class, roll, section) VALUES ('Sourav Das', 9, 1, 'day');\nINSERT INTO student (name, class, roll, section) VALUES ('Tamanna Nishat', 10, 1, 'morning');\nINSERT INTO student (name, class, roll, section) VALUES ('Maysha', 10, 1, 'day');\nCREATE TABLE student_info (roll INTEGER, name TEXT);\nCREATE TABLE result (roll INTEGER, subject TEXT, marks REAL);\nINSERT INTO student_info (roll, name) VALUES (1, 'Mizanur Rahman'), (2, 'Maysha'), (10, 'Mosharraf Hossain');\nINSERT INTO result (roll, subject, marks) VALUES (1, 'Bangla', 79), (1, 'English', 76), (1, 'Mathematics', 74), (2, 'Bangla', 75), (2, 'English', 80), (2, 'Mathematics', 100), (10, 'Bangla', 82), (10, 'English', 70), (10, 'Mathematics', 98);\n";
window.SQL_EXAMPLES = [
 "SELECT * FROM student;",
 "SELECT name, class FROM student;",
 "SELECT * FROM student WHERE class = 9;",
 "SELECT * FROM student WHERE section = 'morning';",
 "SELECT * FROM student WHERE class = 9 AND section = 'morning';",
 "SELECT * FROM student WHERE class = 9 OR section = 'morning';",
 "SELECT * FROM student WHERE class <> 9 AND section = 'morning';",
 "SELECT * FROM student WHERE class IN (8, 9, 10) ORDER BY roll;",
 "SELECT name FROM student WHERE class = 10 AND roll = 1 AND section = 'day';",
 "SELECT roll, subject, marks FROM result WHERE roll = 1;",
 "SELECT name, result.roll, subject, marks FROM result, student_info WHERE result.roll = student_info.roll;",
 "SELECT name, result.roll, subject, marks FROM result, student_info WHERE result.roll = student_info.roll AND marks >= 80;",
 "SELECT subject, marks FROM result WHERE roll = 2 ORDER BY marks DESC;",
 "UPDATE student SET class = 10, roll = 3 WHERE name = 'Maysha';",
 "DELETE FROM student WHERE name = 'Bazlur Rahman' AND class = 8 AND roll = 1;",
 "CREATE TABLE club (name TEXT, moderator TEXT, established TEXT);",
 "INSERT INTO club (name, moderator, established) VALUES ('Science Club', 'Ms. Fatema Akhter', '2001-01-01');",
 "SELECT * FROM student WHERE section = morning;"
];
