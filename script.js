        const quizQuestions = [
            {
                question: "1. Which of the following statements are TRUE regarding the Entity-Relationship (ER) model?",
                options: [
                    "a) A weak entity must have a total participation constraint in its identifying relationship.",
                    "b) A ternary relationship can always be decomposed into three binary relationships without loss of information.",
                    "c) A multi-valued attribute can be part of a primary key in a relation derived from an ER diagram.",
                    "d) The (min, max) notation (structural constraint) defines both cardinality ratio and participation constraints."
                ],
                answers: [0, 3] // a, d
            },
            {
                question: "2. When mapping a binary 1:1 relationship type to the relational model, which option(s) are valid?",
                options: [
                    "a) Always merge the two entity types into a single relation.",
                    "b) Include the primary key of either entity as a foreign key in the other's relation.",
                    "c) Include the primary key of the entity with partial participation as a foreign key in the relation of the entity with total participation.",
                    "d) Create a separate relation for the relationship, including the primary keys of both entities."
                ],
                answers: [1, 3] // b, d
            },
            {
                question: "3. Consider the relational schema: `Employee(Ssn, Name, Dno)`, `Department(Dno, Dname, MgrSsn)`. `Dno` in Employee is a FK to Department. `MgrSsn` in Department is a FK to Employee. Which operation(s) could cause a referential integrity violation that cannot be resolved by a simple reject action?",
                options: [
                    "a) Deleting an Employee who is a manager of a Department.",
                    "b) Inserting a new Department with a `MgrSsn` that does not exist in Employee.",
                    "c) Updating the `Dno` of an Employee to a value that does not exist in Department.",
                    "d) Updating the `Ssn` of an Employee who is a manager of a Department."
                ],
                answers: [0, 3] // a, d
            },
            {
                question: "4. In an EER diagram, an overlapping, total specialization of a superclass `Vehicle` into subclasses `Car` and `Truck` implies:",
                options: [
                    "a) Every vehicle must be either a car or a truck, but not both.",
                    "b) A vehicle can be both a car and a truck.",
                    "c) There exist vehicles that are neither a car nor a truck.",
                    "d) The `Car` and `Truck` subclasses will have a shared subclass if a vehicle has properties of both."
                ],
                answers: [1] // b
            },
            {
                question: "5. The use of NULL values in a relational database can lead to complications in which of the following?",
                options: [
                    "a) The evaluation of logical expressions (e.g., `WHERE age > 25`).",
                    "b) The enforcement of referential integrity constraints.",
                    "c) The definition of a superkey.",
                    "d) The calculation of aggregate functions like `SUM(salary)`."
                ],
                answers: [0, 3] // a, d
            },
            {
                question: "6. You execute: `CREATE TABLE Test (id INT PRIMARY KEY, code CHAR(5) UNIQUE NOT NULL, flag BOOLEAN DEFAULT TRUE);` Which insertion(s) will fail?",
                options: [
                    "a) `INSERT INTO Test VALUES (1, 'ABCD', NULL);`",
                    "b) `INSERT INTO Test (id, code) VALUES (2, 'ABCD');` (Assuming a row with code 'ABCD' already exists)",
                    "c) `INSERT INTO Test (id, code) VALUES (3, NULL);`",
                    "d) `INSERT INTO Test (id) VALUES (4);`"
                ],
                answers: [1, 2] // b, c
            },
            {
                question: "7. Given the `products` and `orders` tables with an `ON DELETE CASCADE` constraint on `orders.pno`, what is the outcome of `DELETE FROM products WHERE pno = 101;`?",
                options: [
                    "a) Only the product with pno=101 is deleted.",
                    "b) The product with pno=101 and all orders containing pno=101 are deleted.",
                    "c) The statement will fail if there are any orders for pno=101.",
                    "d) The `pno` in orders for product 101 will be set to NULL."
                ],
                answers: [1] // b
            },
            {
                question: "8. Which SQL query will find supplier names where the second character is 'a' and the last character is 'e'?",
                options: [
                    "a) `SELECT name FROM Supplier WHERE name LIKE '_a%e';`",
                    "b) `SELECT name FROM Supplier WHERE name LIKE '%a_e';`",
                    "c) `SELECT name FROM Supplier WHERE name REGEXP '^.[a].*e$';`",
                    "d) `SELECT name FROM Supplier WHERE name REGEXP '^.a.*e$';`"
                ],
                answers: [0, 2, 3] // a, c, d
            },
            {
                question: "9. A primary disadvantage of the file-based system compared to a DBMS is:",
                options: [
                    "a) Inability to store large amounts of data.",
                    "b) High potential for data duplication and inconsistency.",
                    "c) Lack of a data definition language (DDL).",
                    "d) The requirement for powerful hardware."
                ],
                answers: [1] // b
            },
            {
                question: "10. During which stage(s) of the database design process is the DBMS-specific data model (e.g., relational, object-oriented) first explicitly chosen and used?",
                options: [
                    "a) Requirements Gathering and Analysis",
                    "b) Conceptual Design",
                    "c) Logical Design",
                    "d) Physical Design"
                ],
                answers: [2] // c
            },
            {
                question: "11. In the ER diagram, a ternary relationship `Supply` between `Supplier`, `Part`, and `Project` with a descriptive attribute `Quantity` is mapped to the relational model as:",
                options: [
                    "a) Three new foreign keys added to the `Supplier`, `Part`, and `Project` relations.",
                    "b) A new relation `Supply` with attributes: `Sno`, `Pno`, `Jno`, `Quantity`.",
                    "c) A new relation `Supply` with attributes: `Sno`, `Pno`, `Jno`, and its primary key is `(Sno, Pno, Jno)`.",
                    "d) Cannot be represented directly and must be broken down into binary relationships."
                ],
                answers: [1, 2] // b, c
            },
            {
                question: "12. A weak entity type must always have:",
                options: [
                    "a) A composite attribute as its partial key.",
                    "b) A total participation constraint in its identifying relationship.",
                    "c) At least one multi-valued attribute.",
                    "d) Its own primary key independent of the owner entity."
                ],
                answers: [1] // b
            },
            {
                question: "13. The query `SELECT DATE_ADD('2023-02-28', INTERVAL 1 MONTH);` will return:",
                options: [
                    "a) 2023-03-28",
                    "b) 2023-03-31",
                    "c) 2023-03-30",
                    "d) An error because February doesn't have 30 days."
                ],
                answers: [0] // a -- Note: MySQL and MariaDB would actually return '2023-03-28'
            },
            {
                question: "14. In a relationship `Manages` between `Employee` and `Department` where a department must have exactly one manager and an employee may manage zero or one departments, the correct structural constraints are:",
                options: [
                    "a) Employee: (0,1), Department: (1,1)",
                    "b) Employee: (1,1), Department: (0,1)",
                    "c) Cardinality Ratio: 1:1",
                    "d) Cardinality Ratio: M:1"
                ],
                answers: [0, 2] // a, c
            },
            {
                question: "15. The main purpose of a view in SQL is to: (Select all that apply)",
                options: [
                    "a) Improve physical data independence by hiding complex queries.",
                    "b) Improve performance by materializing the result set.",
                    "c) Improve logical data independence and security by restricting access to specific rows/columns.",
                    "d) Allow the same data to be seen by different users in different ways."
                ],
                answers: [0, 2, 3] // a, c, d
            },
            {
                question: "16. When mapping an EER specialization to relations using Option 1 (Superclass and Subclass relations), it is necessary for:",
                options: [
                    "a) The specialization to be disjoint.",
                    "b) The specialization to be total.",
                    "c) The primary key of every subclass relation to also be a foreign key to the superclass relation.",
                    "d) The superclass relation to contain a type attribute."
                ],
                answers: [2] // c
            },
            {
                question: "17. Which of the following SQL data types are suitable for storing a large text document (e.g., 100,000 characters)?",
                options: [
                    "a) `VARCHAR(100000)`",
                    "b) `TEXT`",
                    "c) `CLOB`",
                    "d) `MEDIUMTEXT`"
                ],
                answers: [1, 2, 3] // b, c, d
            },
            {
                question: "18. The SQL query `SELECT * FROM R, S;` is equivalent to which relational algebra operation?",
                options: [
                    "a) R ∪ S",
                    "b) R ∩ S",
                    "c) R × S",
                    "d) R ⋈ S"
                ],
                answers: [2] // c
            },
            {
                question: "19. Given a relation R(A, B, C) with functional dependencies A -> B and B -> C, which of the following is true?",
                options: [
                    "a) A is a candidate key.",
                    "b) B is a candidate key.",
                    "c) The relation is in 2NF.",
                    "d) The relation is in 3NF."
                ],
                answers: [0, 2] // a, c
            },
            {
                question: "20. Consider a relation with a CHECK constraint `salary > 1000`. An UPDATE operation sets `salary = salary * 0.9` for all employees. What is a potential outcome?",
                options: [
                    "a) The operation will always succeed.",
                    "b) The operation will fail if any employee's new salary would be <= 1000.",
                    "c) The operation may succeed for some rows and fail for others, leaving the database in an inconsistent state.",
                    "d) The DBMS will automatically adjust the constraint to allow the update."
                ],
                answers: [1] // b
            },
            {
                question: "21. An attribute that can be divided into smaller sub-parts is called a:",
                options: [
                    "a) Derived attribute",
                    "b) Composite attribute",
                    "c) Multi-valued attribute",
                    "d) Simple attribute"
                ],
                answers: [1] // b
            },
            {
                question: "22. The purpose of the DISTINCT clause in a SELECT statement is to:",
                options: [
                    "a) Sort the results in ascending order.",
                    "b) Eliminate duplicate rows from the result set.",
                    "c) Filter rows based on a specified condition.",
                    "d) Combine rows from two or more tables."
                ],
                answers: [1] // b
            },
            {
                question: "23. Which type of database user is responsible for authorizing access to the database, coordinating and monitoring its use, and acquiring software/hardware resources?",
                options: [
                    "a) Database Administrator (DBA)",
                    "b) System Analyst",
                    "c) Application Programmer",
                    "d) Sophisticated End User"
                ],
                answers: [0] // a
            },
            {
                question: "24. An attribute (or set of attributes) that uniquely identifies a tuple within a relation is called a:",
                options: [
                    "a) Foreign key",
                    "b) Super key",
                    "c) Candidate key",
                    "d) Primary key"
                ],
                answers: [1, 2, 3] // b, c, d
            },
            {
                question: "25. Which ALTER TABLE operation is used to add a new column to an existing table?",
                options: [
                    "a) MODIFY COLUMN",
                    "b) ADD COLUMN",
                    "c) INSERT COLUMN",
                    "d) UPDATE COLUMN"
                ],
                answers: [1] // b
            },
            {
                question: "26. The relational data model is based on the concept of:",
                options: [
                    "a) Trees and graphs",
                    "b) Predicate logic and set theory",
                    "c) Object-oriented programming",
                    "d) Network structures"
                ],
                answers: [1] // b
            },
            {
                question: "27. Which aggregate function ignores NULL values in its calculation?",
                options: [
                    "a) COUNT(*)",
                    "b) COUNT(column_name)",
                    "c) SUM(column_name)",
                    "d) AVG(column_name)"
                ],
                answers: [1, 2, 3] // b, c, d
            },
            {
                question: "28. The property that ensures either all operations of a transaction are executed or none are is called:",
                options: [
                    "a) Atomicity",
                    "b) Consistency",
                    "c) Isolation",
                    "d) Durability"
                ],
                answers: [0] // a
            },
            {
                question: "29. A JOIN that returns all rows from the left table, and the matched rows from the right table, with NULLs for no match, is a:",
                options: [
                    "a) INNER JOIN",
                    "b) LEFT OUTER JOIN",
                    "c) RIGHT OUTER JOIN",
                    "d) FULL OUTER JOIN"
                ],
                answers: [1] // b
            },
            {
                question: "30. The process of organizing data to minimize redundancy and avoid update anomalies is called:",
                options: [
                    "a) Aggregation",
                    "b) Generalization",
                    "c) Normalization",
                    "d) Specialization"
                ],
                answers: [2] // c
            },
            {
                question: "31. A subquery that can be executed independently of the outer query is known as a:",
                options: [
                    "a) Correlated subquery",
                    "b) Nested subquery",
                    "c) Non-correlated subquery",
                    "d) Inner query"
                ],
                answers: [2] // c
            },
            {
                question: "32. The entity integrity rule states that:",
                options: [
                    "a) Every foreign key value must match a primary key value in the referenced table.",
                    "b) No primary key value can be NULL.",
                    "c) Every relation must have a primary key.",
                    "d) A primary key can be composite."
                ],
                answers: [1] // b
            },
            {
                question: "33. The wildcard character '%' in the LIKE operator represents:",
                options: [
                    "a) A single character",
                    "b) Zero or more characters",
                    "c) Exactly one digit",
                    "d) A specific set of characters"
                ],
                answers: [1] // b
            },
            {
                question: "34. The overall design of the database is called the:",
                options: [
                    "a) Database instance",
                    "b) Database state",
                    "c) Database schema",
                    "d) Meta-data"
                ],
                answers: [2] // c
            },
            {
                question: "35. Which statement(s) are true regarding DELETE and TRUNCATE?",
                options: [
                    "a) DELETE can remove specific rows, TRUNCATE removes all rows.",
                    "b) TRUNCATE is a DDL operation, DELETE is DML.",
                    "c) TRUNCATE can be rolled back, DELETE cannot.",
                    "d) TRUNCATE resets auto-increment counters, DELETE does not."
                ],
                answers: [0, 1, 3] // a, b, d
            },
            {
                question: "36. The ability to change the conceptual schema without affecting external schemas or application programs is called:",
                options: [
                    "a) Physical data independence",
                    "b) Logical data independence",
                    "c) Structural independence",
                    "d) Program independence"
                ],
                answers: [1] // b
            },
            {
                question: "37. When using the GROUP BY clause, the SELECT list can include:",
                options: [
                    "a) Any column from the tables in the FROM clause.",
                    "b) Only aggregate functions.",
                    "c) Only the columns used in the GROUP BY clause.",
                    "d) The columns used in the GROUP BY clause and aggregate functions."
                ],
                answers: [3] // d
            },
            {
                question: "38. A foreign key must:",
                options: [
                    "a) Be unique within its table.",
                    "b) Reference a primary key or a unique key in another table.",
                    "c) Have the same data type as the primary key it references.",
                    "d) Never contain a NULL value."
                ],
                answers: [1, 2] // b, c
            },
            {
                question: "39. The default sort order for the ORDER BY clause is:",
                options: [
                    "a) Ascending",
                    "b) Descending",
                    "c) Random",
                    "d) Depends on the data type"
                ],
                answers: [0] // a
            },
            {
                question: "40. The language used to define the database structure is:",
                options: [
                    "a) DML (Data Manipulation Language)",
                    "b) DDL (Data Definition Language)",
                    "c) DCL (Data Control Language)",
                    "d) TCL (Transaction Control Language)"
                ],
                answers: [1] // b
            },
            {
                question: "41. SQL - HAVING Clause\nThe HAVING clause is used to:",
                options: [
                    "a) Filter rows before they are grouped.",
                    "b) Filter groups after the GROUP BY has been applied.",
                    "c) Sort the final result set.",
                    "d) Specify which tables to query."
                ],
                answers: [1]
            },
            {
                question: "42. Candidate Key\nA candidate key is defined by which property/properties?",
                options: [
                    "a) Uniqueness",
                    "b) Minimality",
                    "c) Irreducibility",
                    "d) It must be a single attribute."
                ],
                answers: [0, 1, 2]
            },
            {
                question: "43. SQL - BETWEEN Operator\nThe BETWEEN operator in a WHERE clause is:",
                options: [
                    "a) Inclusive of the boundary values.",
                    "b) Exclusive of the boundary values.",
                    "c) Used only with numeric values.",
                    "d) Equivalent to a pair of <= and >= conditions."
                ],
                answers: [0, 3]
            },
            {
                question: "44. DBMS Components\nThe system catalog in a DBMS contains:",
                options: [
                    "a) The actual user data.",
                    "b) Meta-data (data about the data).",
                    "c) Data definitions, constraints, and user information.",
                    "d) Backup and recovery logs."
                ],
                answers: [1, 2]
            },
            {
                question: "45. SQL - IS NULL\nTo find rows where a column contains a NULL value, you must use:",
                options: [
                    "a) WHERE column = NULL",
                    "b) WHERE column == NULL",
                    "c) WHERE column IS NULL",
                    "d) WHERE NULL(column)"
                ],
                answers: [2]
            },
            {
                question: "46. Ternary Relationship\nA relationship that involves three entity types is called a:",
                options: [
                    "a) Unary relationship",
                    "b) Binary relationship",
                    "c) Ternary relationship",
                    "d) N-ary relationship"
                ],
                answers: [2]
            },
            {
                question: "47. SQL - UNION Operator\nThe UNION operator is used to:",
                options: [
                    "a) Combine the result sets of two or more SELECT statements.",
                    "b) Return only distinct rows by default.",
                    "c) Return all rows, including duplicates, unless UNION ALL is used.",
                    "d) Combine rows from tables based on a related column."
                ],
                answers: [0, 1]
            },
            {
                question: "48. Superkey\nA superkey is:",
                options: [
                    "a) Always the primary key.",
                    "b) A set of attributes that uniquely identifies a tuple.",
                    "c) A candidate key.",
                    "d) Can have redundant attributes."
                ],
                answers: [1, 3]
            },
            {
                question: "49. SQL - Auto Increment\nThe AUTO_INCREMENT attribute in MySQL is typically used for:",
                options: [
                    "a) Any column that contains numbers.",
                    "b) Generating unique values for a primary key column.",
                    "c) Columns that are foreign keys.",
                    "d) Columns that have a UNIQUE constraint."
                ],
                answers: [1]
            },
            {
                question: "50. Data Redundancy\nA major problem caused by data redundancy is:",
                options: [
                    "a) Improved data consistency.",
                    "b) Data inconsistency.",
                    "c) Wasted storage space.",
                    "d) Faster query performance."
                ],
                answers: [1, 2]
            },
            {
                question: "51. SQL - Date Functions\nWhich function returns the current date?",
                options: [
                    "a) NOW()",
                    "b) CURDATE()",
                    "c) CURRENT_DATE()",
                    "d) SYSDATE()"
                ],
                answers: [1, 2]
            },
            {
                question: "52. Partial Participation\nIn an ER diagram, partial participation is represented by a:",
                options: [
                    "a) Single line",
                    "b) Double line",
                    "c) Dashed line",
                    "d) Thick line"
                ],
                answers: [0]
            },
            {
                question: "53. SQL - String Functions\nThe function that returns the number of characters in a string is:",
                options: [
                    "a) LENGTH()",
                    "b) CHAR_LENGTH()",
                    "c) SIZE()",
                    "d) COUNT()"
                ],
                answers: [0, 1]
            },
            {
                question: "54. DBMS Advantages\nWhich is an advantage of a DBMS?",
                options: [
                    "a) Reduced application development time.",
                    "b) Enforcement of data integrity constraints.",
                    "c) Centralized management of data and security.",
                    "d) All of the above."
                ],
                answers: [3]
            },
            {
                question: "55. SQL - Constraints\nA constraint that ensures a column cannot have a NULL value is:",
                options: [
                    "a) UNIQUE",
                    "b) NOT NULL",
                    "c) CHECK",
                    "d) DEFAULT"
                ],
                answers: [1]
            },
            {
                question: "56. Multi-valued Attribute\nAn attribute that can have multiple values for a single entity instance is called a:",
                options: [
                    "a) Simple attribute",
                    "b) Composite attribute",
                    "c) Multi-valued attribute",
                    "d) Derived attribute"
                ],
                answers: [2]
            },
            {
                question: "57. SQL - INSERT Statement\nThe INSERT statement is used to:",
                options: [
                    "a) Add new rows to a table.",
                    "b) Modify existing rows in a table.",
                    "c) Remove rows from a table.",
                    "d) Change the structure of a table."
                ],
                answers: [0]
            },
            {
                question: "58. Foreign Key\nA foreign key is used to:",
                options: [
                    "a) Uniquely identify a tuple within a relation.",
                    "b) Establish a relationship between two relations.",
                    "c) Ensure referential integrity.",
                    "d) Create a primary key."
                ],
                answers: [1, 2]
            },
            {
                question: "59. SQL - UPDATE Statement\nThe UPDATE statement is used to:",
                options: [
                    "a) Add new rows to a table.",
                    "b) Modify existing data in a table.",
                    "c) Remove rows from a table.",
                    "d) Change the structure of a table."
                ],
                answers: [1]
            },
            {
                question: "60. Cardinality Ratio\nThe cardinality ratio 1:N between entities A and B in a relationship R means:",
                options: [
                    "a) One entity in A is associated with many entities in B.",
                    "b) One entity in B is associated with many entities in A.",
                    "c) Many entities in A are associated with many entities in B.",
                    "d) One entity in A is associated with one entity in B."
                ],
                answers: [0]
            },
            {
                question: "61. SQL - DELETE Statement\nThe DELETE statement without a WHERE clause will:",
                options: [
                    "a) Delete the first row in the table.",
                    "b) Delete the last row in the table.",
                    "c) Delete all rows in the table.",
                    "d) Raise an error."
                ],
                answers: [2]
            },
            {
                question: "62. Derived Attribute\nAn attribute whose value can be calculated from other stored attributes is called a:",
                options: [
                    "a) Stored attribute",
                    "b) Composite attribute",
                    "c) Multi-valued attribute",
                    "d) Derived attribute"
                ],
                answers: [3]
            },
            {
                question: "63. SQL - SELECT Statement\nThe basic structure of an SQL query consists of the clauses: (select all that apply)",
                options: [
                    "a) SELECT, FROM",
                    "b) WHERE",
                    "c) GROUP BY, HAVING",
                    "d) ORDER BY"
                ],
                answers: [0, 1, 2, 3]
            },
            {
                question: "64. Primary Key\nThe primary key of a relation must be:",
                options: [
                    "a) Unique",
                    "b) Not NULL",
                    "c) A single attribute",
                    "d) Minimal"
                ],
                answers: [0, 1, 3]
            },
            {
                question: "65. SQL - Logical Operators\nThe logical operators in SQL are:",
                options: [
                    "a) AND, OR, NOT",
                    "b) &, |, !",
                    "c) +, -, *",
                    "d) <, >, ="
                ],
                answers: [0]
            },
            {
                question: "66. Specialization\nThe process of defining a set of subclasses of a superclass is called:",
                options: [
                    "a) Generalization",
                    "b) Specialization",
                    "c) Aggregation",
                    "d) Normalization"
                ],
                answers: [1]
            },
            {
                question: "67. SQL - Arithmetic Operators\nWhich are arithmetic operators in SQL?",
                options: [
                    "a) +, -, *, /",
                    "b) AND, OR, NOT",
                    "c) <, >, =",
                    "d) %, MOD"
                ],
                answers: [0, 3]
            },
            {
                question: "68. Generalization\nThe process of synthesizing a superclass from multiple subclasses is called:",
                options: [
                    "a) Generalization",
                    "b) Specialization",
                    "c) Aggregation",
                    "d) Normalization"
                ],
                answers: [0]
            },
            {
                question: "69. SQL - Comments\nSingle-line comments in SQL can be started with:",
                options: [
                    "a) --",
                    "b) //",
                    "c) /*",
                    "d) #"
                ],
                answers: [0, 3]
            },
            {
                question: "70. Meta-data\nData about the data is known as:",
                options: [
                    "a) Mega-data",
                    "b) Meta-data",
                    "c) Micro-data",
                    "d) Main-data"
                ],
                answers: [1]
            },
            {
                question: "71. SQL - Wildcards\nThe underscore (_) wildcard in the LIKE operator represents:",
                options: [
                    "a) Zero or more characters",
                    "b) A single character",
                    "c) A single digit",
                    "d) Any character in a specified set"
                ],
                answers: [1]
            },
            {
                question: "72. Database State\nThe data in the database at a particular moment in time is called the:",
                options: [
                    "a) Database schema",
                    "b) Database instance",
                    "c) Database state",
                    "d) Meta-data"
                ],
                answers: [1, 2]
            },
            {
                question: "73. SQL - Aggregate Functions\nWhich are aggregate functions in SQL?",
                options: [
                    "a) AVG(), SUM()",
                    "b) COUNT(), MAX(), MIN()",
                    "c) FIRST(), LAST()",
                    "d) ROUND(), TRUNCATE()"
                ],
                answers: [0, 1]
            },
            {
                question: "74. Relationship Attributes\nAttributes can be assigned to:",
                options: [
                    "a) Entities only",
                    "b) Relationships only",
                    "c) Both entities and relationships",
                    "d) Neither entities nor relationships"
                ],
                answers: [2]
            },
            {
                question: "75. SQL - Aliases\nColumn aliases in SQL are used to:",
                options: [
                    "a) Rename a column heading in the output.",
                    "b) Rename the column in the table permanently.",
                    "c) Provide a temporary name for a column during query execution.",
                    "d) Create a new column."
                ],
                answers: [0, 2]
            },
            {
                question: "76. DBMS Environment\nThe components of a DBMS environment include: (select all that apply)",
                options: [
                    "a) Hardware, Software, Data",
                    "b) Procedures, People",
                    "c) Networks, Protocols",
                    "d) Users, Applications"
                ],
                answers: [0, 1]
            },
            {
                question: "77. SQL - IN Operator\nThe IN operator is used to:",
                options: [
                    "a) Specify a range of values.",
                    "b) Test for values in a specified list.",
                    "c) Perform pattern matching.",
                    "d) Test for NULL values."
                ],
                answers: [1]
            },
            {
                question: "78. Weak Entity Notation\nIn an ER diagram, a weak entity is represented by a:",
                options: [
                    "a) Single rectangle",
                    "b) Double rectangle",
                    "c) Dashed rectangle",
                    "d) Rounded rectangle"
                ],
                answers: [1]
            },
            {
                question: "79. SQL - Scalar Functions\nFunctions that operate on a single value and return a single value are called:",
                options: [
                    "a) Aggregate functions",
                    "b) Scalar functions",
                    "c) Group functions",
                    "d) Vector functions"
                ],
                answers: [1]
            },
            {
                question: "80. ISA Hierarchy\nThe symbol \"ISA\" in an EER diagram indicates a:",
                options: [
                    "a) Relationship",
                    "b) Superclass/subclass relationship",
                    "c) Weak entity",
                    "d) Ternary relationship"
                ],
                answers: [1]
            },
            {
                question: "81. SQL - Data Control Language (DCL)\nDCL commands are used to:",
                options: [
                    "a) Define the database structure.",
                    "b) Manipulate data in the database.",
                    "c) Control access to the database.",
                    "d) Manage transactions."
                ],
                answers: [2]
            },
            {
                question: "82. Recursive Relationship\nA relationship where the same entity type participates more than once in different roles is a:",
                options: [
                    "a) Unary relationship",
                    "b) Binary relationship",
                    "c) Ternary relationship",
                    "d) Recursive relationship"
                ],
                answers: [0, 3]
            },
            {
                question: "83. SQL - Transaction Control Language (TCL)\nTCL commands are used to:",
                options: [
                    "a) Define the database structure.",
                    "b) Manipulate data in the database.",
                    "c) Control access to the database.",
                    "d) Manage transactions (e.g., commit, rollback)."
                ],
                answers: [3]
            },
            {
                question: "84. Composite Attribute\nAn example of a composite attribute is:",
                options: [
                    "a) Age",
                    "b) PhoneNumber",
                    "c) Address (comprising Street, City, Zip)",
                    "d) Salary"
                ],
                answers: [2]
            },
            {
                question: "85. SQL - DROP TABLE\nThe DROP TABLE statement is used to:",
                options: [
                    "a) Delete all rows from a table.",
                    "b) Remove a table from the database.",
                    "c) Change the structure of a table.",
                    "d) Create a backup of a table."
                ],
                answers: [1]
            },
            {
                question: "86. Degree of a Relationship\nThe degree of a relationship is the number of:",
                options: [
                    "a) Attributes in the relationship.",
                    "b) Entity types participating in the relationship.",
                    "c) Tuples in the relationship.",
                    "d) Roles in the relationship."
                ],
                answers: [1]
            },
            {
                question: "87. SQL - CASE Expression\nThe CASE expression is used to:",
                options: [
                    "a) Add conditional logic to a SQL query.",
                    "b) Control the flow of execution of SQL statements.",
                    "c) Handle exceptions in SQL.",
                    "d) Define a new data type."
                ],
                answers: [0]
            },
            {
                question: "88. Disjoint Constraint\nIn a specialization, if an entity can be a member of at most one subclass, the constraint is:",
                options: [
                    "a) Overlapping",
                    "b) Disjoint",
                    "c) Total",
                    "d) Partial"
                ],
                answers: [1]
            },
            {
                question: "89. SQL - EXISTS Operator\nThe EXISTS operator is used to:",
                options: [
                    "a) Test for the existence of any rows in a subquery result.",
                    "b) Check if a value exists in a list.",
                    "c) Verify if a table exists in the database.",
                    "d) Determine if a column contains a NULL value."
                ],
                answers: [0]
            },
            {
                question: "90. Attribute Inheritance\nA key concept in the EER model where a subclass inherits all attributes and relationships of its superclass is called:",
                options: [
                    "a) Polymorphism",
                    "b) Encapsulation",
                    "c) Attribute inheritance",
                    "d) Generalization"
                ],
                answers: [2]
            },
            {
                question: "91. SQL - ROLLBACK\nThe ROLLBACK command is used to:",
                options: [
                    "a) Permanently save changes made during a transaction.",
                    "b) Undo changes made during the current transaction.",
                    "c) Start a new transaction.",
                    "d) Define a savepoint within a transaction."
                ],
                answers: [1]
            },
            {
                question: "92. Category (Union Type)\nIn EER modeling, a category is used to model a:",
                options: [
                    "a) Subclass with a single superclass.",
                    "b) Subclass with multiple superclasses (multiple inheritance).",
                    "c) Union of different entity types.",
                    "d) Specialization hierarchy."
                ],
                answers: [2]
            },
            {
                question: "93. SQL - GRANT Statement\nThe GRANT statement is used to:",
                options: [
                    "a) Take away user privileges.",
                    "b) Give privileges to users.",
                    "c) Create a new user.",
                    "d) Change a user's password."
                ],
                answers: [1]
            },
            {
                question: "94. Object-Based Data Models\nData models that include object-oriented concepts like inheritance and encapsulation are called:",
                options: [
                    "a) Relational data models",
                    "b) Object-based data models",
                    "c) Network data models",
                    "d) Hierarchical data models"
                ],
                answers: [1]
            },
            {
                question: "95. SQL - REVOKE Statement\nThe REVOKE statement is used to:",
                options: [
                    "a) Take away user privileges.",
                    "b) Give privileges to users.",
                    "c) Create a new user.",
                    "d) Change a user's password."
                ],
                answers: [0]
            },
            {
                question: "96. History of DBMS\nThe relational model was first proposed by:",
                options: [
                    "a) Charles Bachman",
                    "b) Edgar F. Codd",
                    "c) James Gray",
                    "d) Michael Stonebraker"
                ],
                answers: [1]
            },
            {
                question: "97. SQL - SAVEPOINT\nA SAVEPOINT within a transaction is used to:",
                options: [
                    "a) Permanently save changes up to that point.",
                    "b) Mark a point to which you can later roll back.",
                    "c) End the current transaction.",
                    "d) Release all locks held by the transaction."
                ],
                answers: [1]
            },
            {
                question: "98. Data Abstraction\nThe characteristic of a DBMS that allows it to hide storage details from users is called:",
                options: [
                    "a) Data independence",
                    "b) Data abstraction",
                    "c) Data integrity",
                    "d) Data security"
                ],
                answers: [1]
            },
            {
                question: "99. SQL - COALESCE Function\nThe COALESCE function returns:",
                options: [
                    "a) The first non-NULL value in a list of arguments.",
                    "b) The average of a list of values.",
                    "c) The number of non-NULL values in a list.",
                    "d) The data type of the first argument."
                ],
                answers: [0]
            },
            {
                question: "100. The three-schema architecture consists of:",
                options: [
                    "a) Internal, Conceptual, External schemas",
                    "b) Physical, Logical, View schemas",
                    "c) User, System, Application schemas",
                    "d) Data, Meta-data, Schema schemas"
                ],
                answers: [0] // a
            }
        ];

let currentQuestion = 0;
let userAnswers = Array(quizQuestions.length).fill([]);
let score = 0;

function renderQuestion(index) {
    const q = quizQuestions[index];
    const quizContainer = document.getElementById('quizContainer');
    quizContainer.innerHTML = '';
    const questionDiv = document.createElement('div');
    questionDiv.className = 'question';
    questionDiv.innerHTML = `<p>${q.question}</p>`;
    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'options';
    q.options.forEach((option, optIndex) => {
        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.name = `q${index}`;
        checkbox.value = optIndex;
        if (userAnswers[index].includes(optIndex)) checkbox.checked = true;
        label.appendChild(checkbox);
        label.appendChild(document.createTextNode(option));
        optionsDiv.appendChild(label);
    });
    questionDiv.appendChild(optionsDiv);
    quizContainer.appendChild(questionDiv);
    document.getElementById('feedback').innerHTML = '';
    document.getElementById('progress').textContent = `Question ${index + 1} of ${quizQuestions.length}`;
    document.getElementById('prevBtn').style.display = index > 0 ? 'inline-block' : 'none';
    document.getElementById('nextBtn').style.display = 'none';
    document.getElementById('checkBtn').style.display = 'inline-block';
}

function checkAnswer() {
    const q = quizQuestions[currentQuestion];
    const selectedOptions = [];
    const checkboxes = document.querySelectorAll(`input[name=\"q${currentQuestion}\"]:checked`);
    checkboxes.forEach(checkbox => {
        selectedOptions.push(parseInt(checkbox.value));
    });
    userAnswers[currentQuestion] = selectedOptions;
    const isCorrect = arraysEqual(selectedOptions.sort(), q.answers.slice().sort());
    let feedback = '';
    if (isCorrect) {
        feedback = `<span style='color:green;font-weight:bold;'>Correct!</span>`;
    } else {
        feedback = `<span style='color:red;font-weight:bold;'>Incorrect.</span> <br>Correct answer: ${q.answers.map(ansIndex => `<span class='correct-answer'>${q.options[ansIndex]}</span>`).join(', ')}`;
    }
    document.getElementById('feedback').innerHTML = feedback;
    document.getElementById('nextBtn').style.display = 'inline-block';
    document.getElementById('checkBtn').style.display = 'none';
}

function nextQuestion() {
    if (currentQuestion < quizQuestions.length - 1) {
        currentQuestion++;
        renderQuestion(currentQuestion);
    } else {
        showFinalResult();
    }
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion(currentQuestion);
    }
}

function showFinalResult() {
    score = 0;
    quizQuestions.forEach((q, idx) => {
        if (arraysEqual(userAnswers[idx].slice().sort(), q.answers.slice().sort())) score++;
    });
    document.getElementById('quizContainer').innerHTML = '';
    document.getElementById('feedback').innerHTML = '';
    document.getElementById('progress').innerHTML = '';
    document.getElementById('prevBtn').style.display = 'none';
    document.getElementById('checkBtn').style.display = 'none';
    document.getElementById('nextBtn').style.display = 'none';
    document.getElementById('finalResult').style.display = 'block';
    document.getElementById('finalScore').textContent = `Your Score: ${score} / ${quizQuestions.length}`;
}

function arraysEqual(a, b) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
}

window.onload = function() {
    renderQuestion(currentQuestion);
    document.getElementById('checkBtn').onclick = checkAnswer;
    document.getElementById('nextBtn').onclick = nextQuestion;
    document.getElementById('prevBtn').onclick = prevQuestion;
};