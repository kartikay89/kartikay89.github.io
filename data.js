// Data Engineering — curriculum + full lessons (static data).
// Progress, notes, practice answers and generated starter lessons live only in the visitor's browser.
window.LEARNING_DATA = {
 "areas": [
  {
   "id": "sql",
   "name": "SQL",
   "short": "SQL",
   "color": "#7c3aed",
   "block": 1,
   "description": "The language of tables — ask precise questions of data.",
   "topics": [
    {
     "id": "sql-1",
     "n": 1,
     "title": "SELECT: choosing columns"
    },
    {
     "id": "sql-2",
     "n": 2,
     "title": "WHERE: filtering rows"
    },
    {
     "id": "sql-3",
     "n": 3,
     "title": "ORDER BY and LIMIT"
    },
    {
     "id": "sql-4",
     "n": 4,
     "title": "AND, OR, NOT: combining conditions"
    },
    {
     "id": "sql-5",
     "n": 5,
     "title": "Aggregates: COUNT, SUM, AVG"
    },
    {
     "id": "sql-6",
     "n": 6,
     "title": "GROUP BY: one row per group"
    },
    {
     "id": "sql-7",
     "n": 7,
     "title": "HAVING: filtering groups"
    },
    {
     "id": "sql-8",
     "n": 8,
     "title": "INNER JOIN: only matches survive"
    },
    {
     "id": "sql-9",
     "n": 9,
     "title": "LEFT JOIN: keep every left row"
    },
    {
     "id": "sql-10",
     "n": 10,
     "title": "Joining three tables"
    },
    {
     "id": "sql-11",
     "n": 11,
     "title": "Self joins and aliases"
    },
    {
     "id": "sql-12",
     "n": 12,
     "title": "Subqueries: a query inside a query"
    },
    {
     "id": "sql-13",
     "n": 13,
     "title": "CTEs: naming a step with WITH"
    },
    {
     "id": "sql-14",
     "n": 14,
     "title": "CASE: if-then inside SQL"
    },
    {
     "id": "sql-15",
     "n": 15,
     "title": "NULLs: missing is not zero"
    },
    {
     "id": "sql-16",
     "n": 16,
     "title": "DISTINCT and duplicates"
    },
    {
     "id": "sql-17",
     "n": 17,
     "title": "Window functions: rows that see neighbours"
    },
    {
     "id": "sql-18",
     "n": 18,
     "title": "ROW_NUMBER and ranking"
    },
    {
     "id": "sql-19",
     "n": 19,
     "title": "Deduplication with windows"
    },
    {
     "id": "sql-20",
     "n": 20,
     "title": "Dates and time in SQL"
    },
    {
     "id": "sql-21",
     "n": 21,
     "title": "UNION and set operations"
    },
    {
     "id": "sql-22",
     "n": 22,
     "title": "String and numeric functions"
    },
    {
     "id": "sql-23",
     "n": 23,
     "title": "Indexes and query plans (EXPLAIN)"
    },
    {
     "id": "sql-24",
     "n": 24,
     "title": "Optimisation and senior SQL interview set"
    }
   ]
  },
  {
   "id": "python",
   "name": "Python for Data Engineering",
   "short": "Python",
   "color": "#15803d",
   "block": 1,
   "description": "The language of pipelines — small, readable programs that move data.",
   "topics": [
    {
     "id": "python-1",
     "n": 1,
     "title": "Variables and types"
    },
    {
     "id": "python-2",
     "n": 2,
     "title": "Strings: working with text"
    },
    {
     "id": "python-3",
     "n": 3,
     "title": "Lists: ordered collections"
    },
    {
     "id": "python-4",
     "n": 4,
     "title": "Dictionaries: key and value"
    },
    {
     "id": "python-5",
     "n": 5,
     "title": "Loops and conditionals"
    },
    {
     "id": "python-6",
     "n": 6,
     "title": "Functions: naming a step"
    },
    {
     "id": "python-7",
     "n": 7,
     "title": "Sets, tuples and membership"
    },
    {
     "id": "python-8",
     "n": 8,
     "title": "Comprehensions"
    },
    {
     "id": "python-9",
     "n": 9,
     "title": "Reading and writing files"
    },
    {
     "id": "python-10",
     "n": 10,
     "title": "CSV and JSON in Python"
    },
    {
     "id": "python-11",
     "n": 11,
     "title": "Errors and exceptions"
    },
    {
     "id": "python-12",
     "n": 12,
     "title": "Dates, times and timezones"
    },
    {
     "id": "python-13",
     "n": 13,
     "title": "Modules, packages and virtual environments"
    },
    {
     "id": "python-14",
     "n": 14,
     "title": "APIs with requests"
    },
    {
     "id": "python-15",
     "n": 15,
     "title": "pandas basics: DataFrames"
    },
    {
     "id": "python-16",
     "n": 16,
     "title": "Cleaning data with pandas"
    },
    {
     "id": "python-17",
     "n": 17,
     "title": "Logging like a professional"
    },
    {
     "id": "python-18",
     "n": 18,
     "title": "Testing with pytest"
    },
    {
     "id": "python-19",
     "n": 19,
     "title": "Classes and dataclasses"
    },
    {
     "id": "python-20",
     "n": 20,
     "title": "Structuring a pipeline project"
    }
   ]
  },
  {
   "id": "concepts",
   "name": "Data Engineering Concepts",
   "short": "Concepts",
   "color": "#2563eb",
   "block": 2,
   "description": "The map of the whole field, from what data is to senior trade-offs.",
   "topics": [
    {
     "id": "concepts-1",
     "n": 1,
     "title": "What is data?"
    },
    {
     "id": "concepts-2",
     "n": 2,
     "title": "Table, row, column"
    },
    {
     "id": "concepts-3",
     "n": 3,
     "title": "CSV, JSON, Parquet"
    },
    {
     "id": "concepts-4",
     "n": 4,
     "title": "Spreadsheet vs database"
    },
    {
     "id": "concepts-5",
     "n": 5,
     "title": "What does a data engineer actually do?"
    },
    {
     "id": "concepts-6",
     "n": 6,
     "title": "What is a pipeline?"
    },
    {
     "id": "concepts-7",
     "n": 7,
     "title": "ETL in Python"
    },
    {
     "id": "concepts-8",
     "n": 8,
     "title": "ETL vs ELT"
    },
    {
     "id": "concepts-9",
     "n": 9,
     "title": "Batch processing"
    },
    {
     "id": "concepts-10",
     "n": 10,
     "title": "Streaming"
    },
    {
     "id": "concepts-11",
     "n": 11,
     "title": "Reading from an API"
    },
    {
     "id": "concepts-12",
     "n": 12,
     "title": "Full load vs incremental load"
    },
    {
     "id": "concepts-13",
     "n": 13,
     "title": "CDC: change data capture"
    },
    {
     "id": "concepts-14",
     "n": 14,
     "title": "Scheduling and orchestration"
    },
    {
     "id": "concepts-15",
     "n": 15,
     "title": "Data warehouse vs data lake vs lakehouse"
    },
    {
     "id": "concepts-16",
     "n": 16,
     "title": "OLTP vs OLAP"
    },
    {
     "id": "concepts-17",
     "n": 17,
     "title": "Schema: the contract"
    },
    {
     "id": "concepts-18",
     "n": 18,
     "title": "Partitioning"
    },
    {
     "id": "concepts-19",
     "n": 19,
     "title": "Compression and columnar storage"
    },
    {
     "id": "concepts-20",
     "n": 20,
     "title": "Bronze, Silver, Gold"
    },
    {
     "id": "concepts-21",
     "n": 21,
     "title": "Fact and dimension tables"
    },
    {
     "id": "concepts-22",
     "n": 22,
     "title": "Star schema"
    },
    {
     "id": "concepts-23",
     "n": 23,
     "title": "Slowly changing dimensions"
    },
    {
     "id": "concepts-24",
     "n": 24,
     "title": "Primary keys and duplicates"
    },
    {
     "id": "concepts-25",
     "n": 25,
     "title": "The 5 data-quality checks"
    },
    {
     "id": "concepts-26",
     "n": 26,
     "title": "Schema drift"
    },
    {
     "id": "concepts-27",
     "n": 27,
     "title": "Data contracts and lineage"
    },
    {
     "id": "concepts-28",
     "n": 28,
     "title": "Idempotency"
    },
    {
     "id": "concepts-29",
     "n": 29,
     "title": "Backfills"
    },
    {
     "id": "concepts-30",
     "n": 30,
     "title": "Retries and failures"
    },
    {
     "id": "concepts-31",
     "n": 31,
     "title": "Exactly-once"
    },
    {
     "id": "concepts-32",
     "n": 32,
     "title": "Late data and watermarks"
    },
    {
     "id": "concepts-33",
     "n": 33,
     "title": "Shuffle and skew, conceptually"
    },
    {
     "id": "concepts-34",
     "n": 34,
     "title": "Cost and performance"
    },
    {
     "id": "concepts-35",
     "n": 35,
     "title": "PII, GDPR, masking"
    },
    {
     "id": "concepts-36",
     "n": 36,
     "title": "Lambda vs Kappa architecture"
    },
    {
     "id": "concepts-37",
     "n": 37,
     "title": "Design a sales pipeline"
    },
    {
     "id": "concepts-38",
     "n": 38,
     "title": "Design a real-time dashboard pipeline"
    },
    {
     "id": "concepts-39",
     "n": 39,
     "title": "Migrating legacy Hadoop to the cloud"
    },
    {
     "id": "concepts-40",
     "n": 40,
     "title": "Senior trade-offs"
    }
   ]
  },
  {
   "id": "pyspark",
   "name": "PySpark",
   "short": "PySpark",
   "color": "#b91c1c",
   "block": 2,
   "description": "Python at big-data scale — distributed DataFrames, calmly.",
   "topics": [
    {
     "id": "pyspark-1",
     "n": 1,
     "title": "Why Spark?"
    },
    {
     "id": "pyspark-2",
     "n": 2,
     "title": "Driver and executors"
    },
    {
     "id": "pyspark-3",
     "n": 3,
     "title": "SparkSession and DataFrames"
    },
    {
     "id": "pyspark-4",
     "n": 4,
     "title": "Schemas and types in Spark"
    },
    {
     "id": "pyspark-5",
     "n": 5,
     "title": "select and filter"
    },
    {
     "id": "pyspark-6",
     "n": 6,
     "title": "withColumn and expressions"
    },
    {
     "id": "pyspark-7",
     "n": 7,
     "title": "Aggregations and groupBy"
    },
    {
     "id": "pyspark-8",
     "n": 8,
     "title": "Joins in Spark"
    },
    {
     "id": "pyspark-9",
     "n": 9,
     "title": "Window functions in Spark"
    },
    {
     "id": "pyspark-10",
     "n": 10,
     "title": "Reading and writing Parquet"
    },
    {
     "id": "pyspark-11",
     "n": 11,
     "title": "CSV, JSON and options"
    },
    {
     "id": "pyspark-12",
     "n": 12,
     "title": "Partitioning and repartition"
    },
    {
     "id": "pyspark-13",
     "n": 13,
     "title": "Shuffle: data crossing the network"
    },
    {
     "id": "pyspark-14",
     "n": 14,
     "title": "Skew and salting"
    },
    {
     "id": "pyspark-15",
     "n": 15,
     "title": "Caching and persistence"
    },
    {
     "id": "pyspark-16",
     "n": 16,
     "title": "UDFs and why to avoid them"
    },
    {
     "id": "pyspark-17",
     "n": 17,
     "title": "Delta Lake basics"
    },
    {
     "id": "pyspark-18",
     "n": 18,
     "title": "Structured Streaming basics"
    },
    {
     "id": "pyspark-19",
     "n": 19,
     "title": "explain(): reading a query plan"
    },
    {
     "id": "pyspark-20",
     "n": 20,
     "title": "Broadcast joins"
    },
    {
     "id": "pyspark-21",
     "n": 21,
     "title": "Small files and compaction"
    },
    {
     "id": "pyspark-22",
     "n": 22,
     "title": "Testing Spark code"
    },
    {
     "id": "pyspark-23",
     "n": 23,
     "title": "Performance tuning checklist"
    },
    {
     "id": "pyspark-24",
     "n": 24,
     "title": "Senior Spark interview set"
    }
   ]
  },
  {
   "id": "dsa",
   "name": "Data Structures & Algorithms",
   "short": "DSA",
   "color": "#4f46e5",
   "block": 3,
   "description": "Only the patterns data interviews actually ask, visually.",
   "topics": [
    {
     "id": "dsa-1",
     "n": 1,
     "title": "What is an algorithm?"
    },
    {
     "id": "dsa-2",
     "n": 2,
     "title": "Big O: how work grows"
    },
    {
     "id": "dsa-3",
     "n": 3,
     "title": "Arrays and indexing"
    },
    {
     "id": "dsa-4",
     "n": 4,
     "title": "Strings as arrays"
    },
    {
     "id": "dsa-5",
     "n": 5,
     "title": "Hash maps"
    },
    {
     "id": "dsa-6",
     "n": 6,
     "title": "Sets and deduplication"
    },
    {
     "id": "dsa-7",
     "n": 7,
     "title": "Two pointers"
    },
    {
     "id": "dsa-8",
     "n": 8,
     "title": "Sliding window"
    },
    {
     "id": "dsa-9",
     "n": 9,
     "title": "Prefix sums"
    },
    {
     "id": "dsa-10",
     "n": 10,
     "title": "Stack"
    },
    {
     "id": "dsa-11",
     "n": 11,
     "title": "Queue and deque"
    },
    {
     "id": "dsa-12",
     "n": 12,
     "title": "Linked lists"
    },
    {
     "id": "dsa-13",
     "n": 13,
     "title": "Binary search"
    },
    {
     "id": "dsa-14",
     "n": 14,
     "title": "Sorting, visually"
    },
    {
     "id": "dsa-15",
     "n": 15,
     "title": "Recursion"
    },
    {
     "id": "dsa-16",
     "n": 16,
     "title": "Trees and traversal"
    },
    {
     "id": "dsa-17",
     "n": 17,
     "title": "Binary search trees"
    },
    {
     "id": "dsa-18",
     "n": 18,
     "title": "Heap and priority queue"
    },
    {
     "id": "dsa-19",
     "n": 19,
     "title": "Graphs: BFS"
    },
    {
     "id": "dsa-20",
     "n": 20,
     "title": "Graphs: DFS"
    },
    {
     "id": "dsa-21",
     "n": 21,
     "title": "Dynamic programming basics"
    },
    {
     "id": "dsa-22",
     "n": 22,
     "title": "DP patterns: knapsack and grids"
    },
    {
     "id": "dsa-23",
     "n": 23,
     "title": "Intervals"
    },
    {
     "id": "dsa-24",
     "n": 24,
     "title": "Greedy algorithms"
    },
    {
     "id": "dsa-25",
     "n": 25,
     "title": "Backtracking"
    },
    {
     "id": "dsa-26",
     "n": 26,
     "title": "Tries"
    },
    {
     "id": "dsa-27",
     "n": 27,
     "title": "Union-find"
    },
    {
     "id": "dsa-28",
     "n": 28,
     "title": "Bit manipulation basics"
    },
    {
     "id": "dsa-29",
     "n": 29,
     "title": "Recognising interview patterns"
    },
    {
     "id": "dsa-30",
     "n": 30,
     "title": "DSA mock set"
    }
   ]
  },
  {
   "id": "interview",
   "name": "Interview Questions",
   "short": "Interview",
   "color": "#be185d",
   "block": 3,
   "description": "Calm, structured answers to real data-engineering interview questions.",
   "topics": [
    {
     "id": "interview-1",
     "n": 1,
     "title": "ETL vs ELT — which do you use, and why?"
    },
    {
     "id": "interview-2",
     "n": 2,
     "title": "Batch vs streaming"
    },
    {
     "id": "interview-3",
     "n": 3,
     "title": "Warehouse vs lake vs lakehouse"
    },
    {
     "id": "interview-4",
     "n": 4,
     "title": "Partitioning, explained simply"
    },
    {
     "id": "interview-5",
     "n": 5,
     "title": "Idempotency and backfills"
    },
    {
     "id": "interview-6",
     "n": 6,
     "title": "Exactly-once and CDC"
    },
    {
     "id": "interview-7",
     "n": 7,
     "title": "SQL joins and deduplication"
    },
    {
     "id": "interview-8",
     "n": 8,
     "title": "SQL windows and nth-highest"
    },
    {
     "id": "interview-9",
     "n": 9,
     "title": "Python live-coding warm-up"
    },
    {
     "id": "interview-10",
     "n": 10,
     "title": "PySpark shuffle and skew"
    },
    {
     "id": "interview-11",
     "n": 11,
     "title": "Delta Lake and lakehouse formats"
    },
    {
     "id": "interview-12",
     "n": 12,
     "title": "Data modelling and SCDs"
    },
    {
     "id": "interview-13",
     "n": 13,
     "title": "Data quality and governance"
    },
    {
     "id": "interview-14",
     "n": 14,
     "title": "Hadoop and Hive, honestly"
    },
    {
     "id": "interview-15",
     "n": 15,
     "title": "Design a sales pipeline"
    },
    {
     "id": "interview-16",
     "n": 16,
     "title": "Design a real-time dashboard"
    },
    {
     "id": "interview-17",
     "n": 17,
     "title": "Behavioural stories with STAR"
    },
    {
     "id": "interview-18",
     "n": 18,
     "title": "Ownership and stakeholder stories"
    },
    {
     "id": "interview-19",
     "n": 19,
     "title": "Senior trade-offs: speed, cost, correctness"
    },
    {
     "id": "interview-20",
     "n": 20,
     "title": "Mock interview: concepts round"
    },
    {
     "id": "interview-21",
     "n": 21,
     "title": "Mock interview: SQL round"
    },
    {
     "id": "interview-22",
     "n": 22,
     "title": "Mock interview: Python round"
    },
    {
     "id": "interview-23",
     "n": 23,
     "title": "Mock interview: PySpark round"
    },
    {
     "id": "interview-24",
     "n": 24,
     "title": "Mock interview: system design round"
    },
    {
     "id": "interview-25",
     "n": 25,
     "title": "Explaining a pipeline you built"
    },
    {
     "id": "interview-26",
     "n": 26,
     "title": "Handling a question you do not know"
    },
    {
     "id": "interview-27",
     "n": 27,
     "title": "Questions to ask the interviewer"
    },
    {
     "id": "interview-28",
     "n": 28,
     "title": "Reading a job description for gaps"
    },
    {
     "id": "interview-29",
     "n": 29,
     "title": "Portfolio and channel as proof of work"
    },
    {
     "id": "interview-30",
     "n": 30,
     "title": "Final mock and calm checklist"
    }
   ]
  },
  {
   "id": "system-design",
   "name": "System Design",
   "short": "System Design",
   "color": "#065f46",
   "block": 4,
   "description": "Design data systems out loud: requirements, scale, flow, trade-offs.",
   "topics": [
    {
     "id": "system-design-1",
     "n": 1,
     "title": "How to answer: requirements, scale, design, trade-offs"
    },
    {
     "id": "system-design-2",
     "n": 2,
     "title": "Requirements and scale estimation"
    },
    {
     "id": "system-design-3",
     "n": 3,
     "title": "APIs and ingestion patterns"
    },
    {
     "id": "system-design-4",
     "n": 4,
     "title": "Storage: SQL, NoSQL, lakehouse"
    },
    {
     "id": "system-design-5",
     "n": 5,
     "title": "Caching"
    },
    {
     "id": "system-design-6",
     "n": 6,
     "title": "Queues and Kafka in design"
    },
    {
     "id": "system-design-7",
     "n": 7,
     "title": "Batch architecture"
    },
    {
     "id": "system-design-8",
     "n": 8,
     "title": "Streaming architecture"
    },
    {
     "id": "system-design-9",
     "n": 9,
     "title": "Data warehouse and lakehouse design"
    },
    {
     "id": "system-design-10",
     "n": 10,
     "title": "Partitioning and sharding"
    },
    {
     "id": "system-design-11",
     "n": 11,
     "title": "Replication and consistency"
    },
    {
     "id": "system-design-12",
     "n": 12,
     "title": "Exactly-once and idempotency by design"
    },
    {
     "id": "system-design-13",
     "n": 13,
     "title": "CDC design"
    },
    {
     "id": "system-design-14",
     "n": 14,
     "title": "Real-time dashboard design"
    },
    {
     "id": "system-design-15",
     "n": 15,
     "title": "Design a sales pipeline"
    },
    {
     "id": "system-design-16",
     "n": 16,
     "title": "Design a data-quality platform"
    },
    {
     "id": "system-design-17",
     "n": 17,
     "title": "Design a recommendation data pipeline"
    },
    {
     "id": "system-design-18",
     "n": 18,
     "title": "Cost, reliability and trade-offs"
    },
    {
     "id": "system-design-19",
     "n": 19,
     "title": "Security, privacy and access design"
    },
    {
     "id": "system-design-20",
     "n": 20,
     "title": "Backfills and reprocessing by design"
    },
    {
     "id": "system-design-21",
     "n": 21,
     "title": "Multi-region and disaster recovery"
    },
    {
     "id": "system-design-22",
     "n": 22,
     "title": "Data mesh and domain ownership"
    },
    {
     "id": "system-design-23",
     "n": 23,
     "title": "Observability and SLOs for data"
    },
    {
     "id": "system-design-24",
     "n": 24,
     "title": "Senior mock system-design set"
    }
   ]
  },
  {
   "id": "coding-tasks",
   "name": "Coding Tasks",
   "short": "Coding Tasks",
   "color": "#9a3412",
   "block": 4,
   "description": "Hands-on builds: messy data in, trusted tables out.",
   "topics": [
    {
     "id": "coding-tasks-1",
     "n": 1,
     "title": "Clean a messy CSV"
    },
    {
     "id": "coding-tasks-2",
     "n": 2,
     "title": "Deduplicate orders"
    },
    {
     "id": "coding-tasks-3",
     "n": 3,
     "title": "Build an ETL pipeline end to end"
    },
    {
     "id": "coding-tasks-4",
     "n": 4,
     "title": "Read an API into a table"
    },
    {
     "id": "coding-tasks-5",
     "n": 5,
     "title": "Add data-quality checks"
    },
    {
     "id": "coding-tasks-6",
     "n": 6,
     "title": "Incremental load task"
    },
    {
     "id": "coding-tasks-7",
     "n": 7,
     "title": "Slowly changing dimension task"
    },
    {
     "id": "coding-tasks-8",
     "n": 8,
     "title": "Window-function reporting task"
    },
    {
     "id": "coding-tasks-9",
     "n": 9,
     "title": "PySpark aggregation task"
    },
    {
     "id": "coding-tasks-10",
     "n": 10,
     "title": "Fix a skewed join"
    },
    {
     "id": "coding-tasks-11",
     "n": 11,
     "title": "Build a mini warehouse: bronze, silver, gold"
    },
    {
     "id": "coding-tasks-12",
     "n": 12,
     "title": "Streaming simulation"
    },
    {
     "id": "coding-tasks-13",
     "n": 13,
     "title": "Backfill task"
    },
    {
     "id": "coding-tasks-14",
     "n": 14,
     "title": "SQL reporting mart"
    },
    {
     "id": "coding-tasks-15",
     "n": 15,
     "title": "Parse and summarise logs"
    },
    {
     "id": "coding-tasks-16",
     "n": 16,
     "title": "A test suite for a pipeline"
    },
    {
     "id": "coding-tasks-17",
     "n": 17,
     "title": "Prepare dashboard-ready data"
    },
    {
     "id": "coding-tasks-18",
     "n": 18,
     "title": "Idempotent reruns task"
    },
    {
     "id": "coding-tasks-19",
     "n": 19,
     "title": "Schema-drift defence task"
    },
    {
     "id": "coding-tasks-20",
     "n": 20,
     "title": "Capstone: production-style pipeline"
    }
   ]
  },
  {
   "id": "hadoop",
   "name": "Hadoop",
   "short": "Hadoop",
   "color": "#b45309",
   "block": 5,
   "description": "How distributed storage and processing began — and why it still matters.",
   "topics": [
    {
     "id": "hadoop-1",
     "n": 1,
     "title": "Why one machine is not enough"
    },
    {
     "id": "hadoop-2",
     "n": 2,
     "title": "HDFS blocks and replication"
    },
    {
     "id": "hadoop-3",
     "n": 3,
     "title": "NameNode and DataNodes"
    },
    {
     "id": "hadoop-4",
     "n": 4,
     "title": "YARN and resource management"
    },
    {
     "id": "hadoop-5",
     "n": 5,
     "title": "MapReduce, visually"
    },
    {
     "id": "hadoop-6",
     "n": 6,
     "title": "Hadoop ecosystem map"
    },
    {
     "id": "hadoop-7",
     "n": 7,
     "title": "Ingestion with Sqoop patterns"
    },
    {
     "id": "hadoop-8",
     "n": 8,
     "title": "Scheduling with Oozie patterns"
    },
    {
     "id": "hadoop-9",
     "n": 9,
     "title": "Hadoop security basics"
    },
    {
     "id": "hadoop-10",
     "n": 10,
     "title": "File formats on HDFS"
    },
    {
     "id": "hadoop-11",
     "n": 11,
     "title": "Compression on Hadoop"
    },
    {
     "id": "hadoop-12",
     "n": 12,
     "title": "Hadoop vs Spark"
    },
    {
     "id": "hadoop-13",
     "n": 13,
     "title": "Operating a cluster: failures"
    },
    {
     "id": "hadoop-14",
     "n": 14,
     "title": "Cost of on-premise data"
    },
    {
     "id": "hadoop-15",
     "n": 15,
     "title": "Why companies migrate away"
    },
    {
     "id": "hadoop-16",
     "n": 16,
     "title": "Hadoop interview set"
    }
   ]
  },
  {
   "id": "hive",
   "name": "Hive",
   "short": "Hive",
   "color": "#a16207",
   "block": 5,
   "description": "SQL on Hadoop — tables, partitions and HiveQL.",
   "topics": [
    {
     "id": "hive-1",
     "n": 1,
     "title": "Hive tables and metastore"
    },
    {
     "id": "hive-2",
     "n": 2,
     "title": "Managed vs external tables"
    },
    {
     "id": "hive-3",
     "n": 3,
     "title": "Partitions and buckets"
    },
    {
     "id": "hive-4",
     "n": 4,
     "title": "File formats in Hive"
    },
    {
     "id": "hive-5",
     "n": 5,
     "title": "HiveQL basics"
    },
    {
     "id": "hive-6",
     "n": 6,
     "title": "Joins and aggregations in Hive"
    },
    {
     "id": "hive-7",
     "n": 7,
     "title": "Window functions in Hive"
    },
    {
     "id": "hive-8",
     "n": 8,
     "title": "SerDe and schema evolution"
    },
    {
     "id": "hive-9",
     "n": 9,
     "title": "Dynamic partitioning"
    },
    {
     "id": "hive-10",
     "n": 10,
     "title": "Hive performance tuning"
    },
    {
     "id": "hive-11",
     "n": 11,
     "title": "Tez and execution engines"
    },
    {
     "id": "hive-12",
     "n": 12,
     "title": "Hive transactions and ACID"
    },
    {
     "id": "hive-13",
     "n": 13,
     "title": "Security and access in Hive"
    },
    {
     "id": "hive-14",
     "n": 14,
     "title": "Hive vs Spark SQL"
    },
    {
     "id": "hive-15",
     "n": 15,
     "title": "Migrating Hive workloads"
    },
    {
     "id": "hive-16",
     "n": 16,
     "title": "Hive interview set"
    }
   ]
  },
  {
   "id": "databricks",
   "name": "Databricks, Delta & Iceberg",
   "short": "Databricks",
   "color": "#dc2626",
   "block": 6,
   "description": "The modern lakehouse stack: Delta, Iceberg, catalogs and compute.",
   "topics": [
    {
     "id": "databricks-1",
     "n": 1,
     "title": "Warehouse, lake, lakehouse"
    },
    {
     "id": "databricks-2",
     "n": 2,
     "title": "Delta Lake: tables on files"
    },
    {
     "id": "databricks-3",
     "n": 3,
     "title": "Delta transactions and time travel"
    },
    {
     "id": "databricks-4",
     "n": 4,
     "title": "Schema evolution and enforcement"
    },
    {
     "id": "databricks-5",
     "n": 5,
     "title": "Apache Iceberg vs Delta Lake"
    },
    {
     "id": "databricks-6",
     "n": 6,
     "title": "Catalogs and Unity Catalog"
    },
    {
     "id": "databricks-7",
     "n": 7,
     "title": "Medallion architecture on Databricks"
    },
    {
     "id": "databricks-8",
     "n": 8,
     "title": "Jobs, clusters and cost control"
    },
    {
     "id": "databricks-9",
     "n": 9,
     "title": "Optimising Delta tables"
    },
    {
     "id": "databricks-10",
     "n": 10,
     "title": "Databricks interview set"
    }
   ]
  },
  {
   "id": "dbt",
   "name": "dbt",
   "short": "dbt",
   "color": "#e11d48",
   "block": 6,
   "description": "Analytics engineering: models, tests and documentation as code.",
   "topics": [
    {
     "id": "dbt-1",
     "n": 1,
     "title": "Why dbt? Models as SELECTs"
    },
    {
     "id": "dbt-2",
     "n": 2,
     "title": "Sources and staging models"
    },
    {
     "id": "dbt-3",
     "n": 3,
     "title": "ref(), lineage and DAGs"
    },
    {
     "id": "dbt-4",
     "n": 4,
     "title": "Tests: unique, not-null, relationships"
    },
    {
     "id": "dbt-5",
     "n": 5,
     "title": "Snapshots and SCDs in dbt"
    },
    {
     "id": "dbt-6",
     "n": 6,
     "title": "Macros and Jinja basics"
    },
    {
     "id": "dbt-7",
     "n": 7,
     "title": "Documentation and exposures"
    },
    {
     "id": "dbt-8",
     "n": 8,
     "title": "dbt contracts and semantic layer"
    }
   ]
  },
  {
   "id": "airflow",
   "name": "Airflow",
   "short": "Airflow",
   "color": "#0891b2",
   "block": 7,
   "description": "Orchestration: who runs the pipeline at 2 a.m., and in what order.",
   "topics": [
    {
     "id": "airflow-1",
     "n": 1,
     "title": "DAGs, tasks and dependencies"
    },
    {
     "id": "airflow-2",
     "n": 2,
     "title": "Operators and sensors"
    },
    {
     "id": "airflow-3",
     "n": 3,
     "title": "Scheduling and data intervals"
    },
    {
     "id": "airflow-4",
     "n": 4,
     "title": "Retries, timeouts and SLAs"
    },
    {
     "id": "airflow-5",
     "n": 5,
     "title": "Backfills in Airflow"
    },
    {
     "id": "airflow-6",
     "n": 6,
     "title": "XComs and passing data"
    },
    {
     "id": "airflow-7",
     "n": 7,
     "title": "Connections, variables and secrets"
    },
    {
     "id": "airflow-8",
     "n": 8,
     "title": "Airflow in production"
    }
   ]
  },
  {
   "id": "azure",
   "name": "Azure Data Engineering",
   "short": "Azure",
   "color": "#0369a1",
   "block": 7,
   "description": "Cloud data services on Azure, from storage to pipelines.",
   "topics": [
    {
     "id": "azure-1",
     "n": 1,
     "title": "Azure data services map"
    },
    {
     "id": "azure-2",
     "n": 2,
     "title": "ADLS Gen2 storage"
    },
    {
     "id": "azure-3",
     "n": 3,
     "title": "Azure Data Factory pipelines"
    },
    {
     "id": "azure-4",
     "n": 4,
     "title": "Mapping data flows"
    },
    {
     "id": "azure-5",
     "n": 5,
     "title": "Synapse and Fabric awareness"
    },
    {
     "id": "azure-6",
     "n": 6,
     "title": "Azure Databricks"
    },
    {
     "id": "azure-7",
     "n": 7,
     "title": "Event Hubs and streaming on Azure"
    },
    {
     "id": "azure-8",
     "n": 8,
     "title": "Identity, Key Vault and security"
    },
    {
     "id": "azure-9",
     "n": 9,
     "title": "Cost management on Azure"
    },
    {
     "id": "azure-10",
     "n": 10,
     "title": "Azure interview set"
    }
   ]
  },
  {
   "id": "kafka",
   "name": "Kafka & Streaming",
   "short": "Kafka",
   "color": "#111827",
   "block": 8,
   "description": "Events that never stop: topics, partitions and consumers.",
   "topics": [
    {
     "id": "kafka-1",
     "n": 1,
     "title": "Why streaming? Events vs tables"
    },
    {
     "id": "kafka-2",
     "n": 2,
     "title": "Topics, partitions and offsets"
    },
    {
     "id": "kafka-3",
     "n": 3,
     "title": "Producers and consumers"
    },
    {
     "id": "kafka-4",
     "n": 4,
     "title": "Consumer groups and rebalancing"
    },
    {
     "id": "kafka-5",
     "n": 5,
     "title": "Delivery guarantees: at-least-once"
    },
    {
     "id": "kafka-6",
     "n": 6,
     "title": "Exactly-once with Kafka"
    },
    {
     "id": "kafka-7",
     "n": 7,
     "title": "Schema registry and Avro"
    },
    {
     "id": "kafka-8",
     "n": 8,
     "title": "Kafka Connect and CDC"
    },
    {
     "id": "kafka-9",
     "n": 9,
     "title": "Stream processing patterns"
    },
    {
     "id": "kafka-10",
     "n": 10,
     "title": "Kafka interview set"
    }
   ]
  },
  {
   "id": "production",
   "name": "Production, DataOps & Quality",
   "short": "Production",
   "color": "#0f766e",
   "block": 8,
   "description": "Running pipelines people can trust: quality, observability, DataOps.",
   "topics": [
    {
     "id": "production-1",
     "n": 1,
     "title": "Data quality as a system"
    },
    {
     "id": "production-2",
     "n": 2,
     "title": "Freshness, volume and anomaly checks"
    },
    {
     "id": "production-3",
     "n": 3,
     "title": "Lineage with OpenLineage ideas"
    },
    {
     "id": "production-4",
     "n": 4,
     "title": "Data contracts in practice"
    },
    {
     "id": "production-5",
     "n": 5,
     "title": "Git and code review for pipelines"
    },
    {
     "id": "production-6",
     "n": 6,
     "title": "CI/CD for data pipelines"
    },
    {
     "id": "production-7",
     "n": 7,
     "title": "Docker for data engineers"
    },
    {
     "id": "production-8",
     "n": 8,
     "title": "Testing strategies: unit to contract"
    },
    {
     "id": "production-9",
     "n": 9,
     "title": "Governance, PII and access control"
    },
    {
     "id": "production-10",
     "n": 10,
     "title": "FinOps: cost-aware data engineering"
    }
   ]
  },
  {
   "id": "snowflake",
   "name": "Snowflake",
   "short": "Snowflake",
   "color": "#0284c7",
   "block": 9,
   "description": "The cloud warehouse: compute, storage and cost control.",
   "topics": [
    {
     "id": "snowflake-1",
     "n": 1,
     "title": "Snowflake architecture"
    },
    {
     "id": "snowflake-2",
     "n": 2,
     "title": "Virtual warehouses and credits"
    },
    {
     "id": "snowflake-3",
     "n": 3,
     "title": "Loading data: COPY and Snowpipe"
    },
    {
     "id": "snowflake-4",
     "n": 4,
     "title": "Streams and tasks"
    },
    {
     "id": "snowflake-5",
     "n": 5,
     "title": "Time travel and cloning"
    },
    {
     "id": "snowflake-6",
     "n": 6,
     "title": "Semi-structured data: VARIANT"
    },
    {
     "id": "snowflake-7",
     "n": 7,
     "title": "Cost control and optimisation"
    },
    {
     "id": "snowflake-8",
     "n": 8,
     "title": "Snowflake interview set"
    }
   ]
  },
  {
   "id": "ai-data",
   "name": "AI-Era Data",
   "short": "AI Data",
   "color": "#9333ea",
   "block": 9,
   "description": "Data for AI: embeddings, retrieval, features and governed access.",
   "topics": [
    {
     "id": "ai-data-1",
     "n": 1,
     "title": "Data for AI and ML"
    },
    {
     "id": "ai-data-2",
     "n": 2,
     "title": "Feature stores and training/serving skew"
    },
    {
     "id": "ai-data-3",
     "n": 3,
     "title": "Unstructured data pipelines"
    },
    {
     "id": "ai-data-4",
     "n": 4,
     "title": "Chunking documents"
    },
    {
     "id": "ai-data-5",
     "n": 5,
     "title": "Embeddings, visually"
    },
    {
     "id": "ai-data-6",
     "n": 6,
     "title": "Vector databases"
    },
    {
     "id": "ai-data-7",
     "n": 7,
     "title": "Hybrid search"
    },
    {
     "id": "ai-data-8",
     "n": 8,
     "title": "RAG retrieval pipelines"
    },
    {
     "id": "ai-data-9",
     "n": 9,
     "title": "Semantic layers and MCP for data"
    },
    {
     "id": "ai-data-10",
     "n": 10,
     "title": "Evaluation datasets and AI quality"
    }
   ]
  },
  {
   "id": "game-dev",
   "name": "Game Development",
   "short": "Game Dev",
   "color": "#65a30d",
   "block": 10,
   "description": "Joy and build-once income: small games, finished and published.",
   "topics": [
    {
     "id": "game-dev-1",
     "n": 1,
     "title": "What is a game loop?"
    },
    {
     "id": "game-dev-2",
     "n": 2,
     "title": "Sprites and coordinates"
    },
    {
     "id": "game-dev-3",
     "n": 3,
     "title": "Input: keyboard and mouse"
    },
    {
     "id": "game-dev-4",
     "n": 4,
     "title": "Collision detection"
    },
    {
     "id": "game-dev-5",
     "n": 5,
     "title": "Score, lives and game state"
    },
    {
     "id": "game-dev-6",
     "n": 6,
     "title": "Sound and music"
    },
    {
     "id": "game-dev-7",
     "n": 7,
     "title": "Game feel and juice"
    },
    {
     "id": "game-dev-8",
     "n": 8,
     "title": "Pygame window and loop"
    },
    {
     "id": "game-dev-9",
     "n": 9,
     "title": "Drawing shapes and images"
    },
    {
     "id": "game-dev-10",
     "n": 10,
     "title": "Moving a player"
    },
    {
     "id": "game-dev-11",
     "n": 11,
     "title": "Enemies and spawning"
    },
    {
     "id": "game-dev-12",
     "n": 12,
     "title": "Bullets and projectiles"
    },
    {
     "id": "game-dev-13",
     "n": 13,
     "title": "Menus and HUD"
    },
    {
     "id": "game-dev-14",
     "n": 14,
     "title": "Build Snake"
    },
    {
     "id": "game-dev-15",
     "n": 15,
     "title": "Build Pong"
    },
    {
     "id": "game-dev-16",
     "n": 16,
     "title": "Build a space shooter"
    },
    {
     "id": "game-dev-17",
     "n": 17,
     "title": "Godot scenes and nodes"
    },
    {
     "id": "game-dev-18",
     "n": 18,
     "title": "GDScript basics"
    },
    {
     "id": "game-dev-19",
     "n": 19,
     "title": "Player movement in Godot"
    },
    {
     "id": "game-dev-20",
     "n": 20,
     "title": "Tilemaps and levels"
    },
    {
     "id": "game-dev-21",
     "n": 21,
     "title": "Camera and parallax"
    },
    {
     "id": "game-dev-22",
     "n": 22,
     "title": "Animation in Godot"
    },
    {
     "id": "game-dev-23",
     "n": 23,
     "title": "Enemy AI basics"
    },
    {
     "id": "game-dev-24",
     "n": 24,
     "title": "UI and HUD in Godot"
    },
    {
     "id": "game-dev-25",
     "n": 25,
     "title": "Saving game data"
    },
    {
     "id": "game-dev-26",
     "n": 26,
     "title": "Exporting for web and Windows"
    },
    {
     "id": "game-dev-27",
     "n": 27,
     "title": "Polish and playtesting"
    },
    {
     "id": "game-dev-28",
     "n": 28,
     "title": "Publishing on itch.io"
    },
    {
     "id": "game-dev-29",
     "n": 29,
     "title": "Pricing a small game"
    },
    {
     "id": "game-dev-30",
     "n": 30,
     "title": "Steam basics and devlogs"
    }
   ]
  },
  {
   "id": "unity",
   "name": "Unity",
   "short": "Unity",
   "color": "#374151",
   "block": 11,
   "description": "Real 2D and 3D games with Unity and C#.",
   "topics": [
    {
     "id": "unity-1",
     "n": 1,
     "title": "Unity editor and scenes"
    },
    {
     "id": "unity-2",
     "n": 2,
     "title": "GameObjects and components"
    },
    {
     "id": "unity-3",
     "n": 3,
     "title": "C# basics for Unity"
    },
    {
     "id": "unity-4",
     "n": 4,
     "title": "Movement and input"
    },
    {
     "id": "unity-5",
     "n": 5,
     "title": "Physics and colliders"
    },
    {
     "id": "unity-6",
     "n": 6,
     "title": "Prefabs"
    },
    {
     "id": "unity-7",
     "n": 7,
     "title": "UI and HUD"
    },
    {
     "id": "unity-8",
     "n": 8,
     "title": "Animation and Animator"
    },
    {
     "id": "unity-9",
     "n": 9,
     "title": "Audio in Unity"
    },
    {
     "id": "unity-10",
     "n": 10,
     "title": "2D platformer project: player"
    },
    {
     "id": "unity-11",
     "n": 11,
     "title": "2D platformer project: levels"
    },
    {
     "id": "unity-12",
     "n": 12,
     "title": "3D basics: camera and lighting"
    },
    {
     "id": "unity-13",
     "n": 13,
     "title": "Materials and shaders intro"
    },
    {
     "id": "unity-14",
     "n": 14,
     "title": "NavMesh enemy AI"
    },
    {
     "id": "unity-15",
     "n": 15,
     "title": "Saving data in Unity"
    },
    {
     "id": "unity-16",
     "n": 16,
     "title": "ScriptableObjects"
    },
    {
     "id": "unity-17",
     "n": 17,
     "title": "Performance basics"
    },
    {
     "id": "unity-18",
     "n": 18,
     "title": "Mobile builds"
    },
    {
     "id": "unity-19",
     "n": 19,
     "title": "Build for Windows and web"
    },
    {
     "id": "unity-20",
     "n": 20,
     "title": "Publishing a small Unity game"
    },
    {
     "id": "unity-21",
     "n": 21,
     "title": "Juice: particles and feedback"
    },
    {
     "id": "unity-22",
     "n": 22,
     "title": "Inventory and menus"
    },
    {
     "id": "unity-23",
     "n": 23,
     "title": "Boss fight project"
    },
    {
     "id": "unity-24",
     "n": 24,
     "title": "Capstone: a complete small game"
    }
   ]
  },
  {
   "id": "blender",
   "name": "Blender",
   "short": "Blender",
   "color": "#ea580c",
   "block": 11,
   "description": "Make the assets your games need: models, materials, animation.",
   "topics": [
    {
     "id": "blender-1",
     "n": 1,
     "title": "Blender interface tour"
    },
    {
     "id": "blender-2",
     "n": 2,
     "title": "Moving, scaling, rotating"
    },
    {
     "id": "blender-3",
     "n": 3,
     "title": "Edit mode and modelling basics"
    },
    {
     "id": "blender-4",
     "n": 4,
     "title": "Modifiers: mirror, array, bevel"
    },
    {
     "id": "blender-5",
     "n": 5,
     "title": "Materials and shading"
    },
    {
     "id": "blender-6",
     "n": 6,
     "title": "UV unwrapping"
    },
    {
     "id": "blender-7",
     "n": 7,
     "title": "Texturing"
    },
    {
     "id": "blender-8",
     "n": 8,
     "title": "Lighting and rendering"
    },
    {
     "id": "blender-9",
     "n": 9,
     "title": "Low-poly modelling style"
    },
    {
     "id": "blender-10",
     "n": 10,
     "title": "Sculpting basics"
    },
    {
     "id": "blender-11",
     "n": 11,
     "title": "Rigging basics"
    },
    {
     "id": "blender-12",
     "n": 12,
     "title": "Animation keyframes"
    },
    {
     "id": "blender-13",
     "n": 13,
     "title": "Character modelling"
    },
    {
     "id": "blender-14",
     "n": 14,
     "title": "Environment modelling"
    },
    {
     "id": "blender-15",
     "n": 15,
     "title": "Props and game assets"
    },
    {
     "id": "blender-16",
     "n": 16,
     "title": "Optimising meshes for games"
    },
    {
     "id": "blender-17",
     "n": 17,
     "title": "Exporting FBX and glTF"
    },
    {
     "id": "blender-18",
     "n": 18,
     "title": "Importing into Unity and Godot"
    },
    {
     "id": "blender-19",
     "n": 19,
     "title": "Procedural basics with geometry nodes"
    },
    {
     "id": "blender-20",
     "n": 20,
     "title": "Compositing and final render"
    },
    {
     "id": "blender-21",
     "n": 21,
     "title": "Making a game-ready character"
    },
    {
     "id": "blender-22",
     "n": 22,
     "title": "Making a game-ready environment"
    },
    {
     "id": "blender-23",
     "n": 23,
     "title": "Asset pack project"
    },
    {
     "id": "blender-24",
     "n": 24,
     "title": "Portfolio renders"
    }
   ]
  }
 ],
 "blocks": [
  {
   "n": 1,
   "title": "SQL + Python",
   "areas": [
    "sql",
    "python"
   ],
   "priority": "Interview first",
   "goal": "Answer SQL and Python questions fluently, live, without panic.",
   "exit": "Write joins, GROUP BY and window queries from memory; clean a small CSV in Python unaided."
  },
  {
   "n": 2,
   "title": "Concepts + PySpark",
   "areas": [
    "concepts",
    "pyspark"
   ],
   "priority": "Interview core",
   "goal": "Explain the whole field and Spark's internals in calm, precise language.",
   "exit": "Explain ETL/ELT, partitioning, shuffle and skew with a diagram each."
  },
  {
   "n": 3,
   "title": "DSA + Interview Questions",
   "areas": [
    "dsa",
    "interview"
   ],
   "priority": "Interview core",
   "goal": "Recognise coding patterns and deliver structured concept answers.",
   "exit": "Solve array/hash/two-pointer problems aloud; answer 20 concept questions in under two minutes each."
  },
  {
   "n": 4,
   "title": "System Design + Coding Tasks",
   "areas": [
    "system-design",
    "coding-tasks"
   ],
   "priority": "Senior signal",
   "goal": "Design pipelines end to end and prove it with working builds.",
   "exit": "Whiteboard a sales pipeline with scale maths and trade-offs; ship the capstone pipeline."
  },
  {
   "n": 5,
   "title": "Hadoop + Hive",
   "areas": [
    "hadoop",
    "hive"
   ],
   "priority": "Legacy strength",
   "goal": "Turn legacy experience into migration stories interviewers value.",
   "exit": "Explain HDFS, YARN, Hive partitions and a migration path to the lakehouse."
  },
  {
   "n": 6,
   "title": "Databricks/Delta/Iceberg + dbt",
   "areas": [
    "databricks",
    "dbt"
   ],
   "priority": "Modern stack",
   "goal": "Close the modern-stack gap: lakehouse formats and analytics engineering.",
   "exit": "Build a Delta medallion pipeline and a tested dbt project."
  },
  {
   "n": 7,
   "title": "Airflow + Azure",
   "areas": [
    "airflow",
    "azure"
   ],
   "priority": "Modern stack",
   "goal": "Orchestrate production pipelines on a cloud platform.",
   "exit": "Schedule, retry and backfill a DAG; land data in ADLS with Data Factory."
  },
  {
   "n": 8,
   "title": "Kafka/Streaming + Production/DataOps",
   "areas": [
    "kafka",
    "production"
   ],
   "priority": "Production",
   "goal": "Stream events safely and run pipelines people can trust.",
   "exit": "Explain exactly-once honestly; add quality checks, lineage and CI to a pipeline."
  },
  {
   "n": 9,
   "title": "Snowflake + AI-Era Data",
   "areas": [
    "snowflake",
    "ai-data"
   ],
   "priority": "Latest industry",
   "goal": "Cloud warehouse fluency plus data for AI: retrieval, features, governance.",
   "exit": "Control Snowflake cost; sketch a governed RAG data pipeline."
  },
  {
   "n": 10,
   "title": "Game Development",
   "areas": [
    "game-dev"
   ],
   "priority": "Joy + income",
   "goal": "Finish and publish small games — proof you can ship.",
   "exit": "One published game with a devlog."
  },
  {
   "n": 11,
   "title": "Unity + Blender",
   "areas": [
    "unity",
    "blender"
   ],
   "priority": "Joy + income",
   "goal": "Make your own assets and put them in a real Unity game.",
   "exit": "A complete small Unity game using your Blender models."
  }
 ],
 "lessons": {
  "sql-8": {
   "code": "-- Orders: 101, 102, 103\n-- Customers: 1, 2, 3\nSELECT\n  o.order_id,\n  o.amount,\n  o.status,\n  c.customer_name\nFROM orders AS o\nINNER JOIN customers AS c\n  ON o.customer_id = c.customer_id\nORDER BY o.order_id;\n-- Result: 101 and 102 only",
   "codeTitle": "inner_join.sql",
   "diagram": {
    "caption": "See orders 101 and 102 stay, while unmatched order 103 and customer Cara fade away.",
    "kind": "join",
    "nodes": [
     "Orders 101–103",
     "Asha, Ben, Cara",
     "Match customer_id",
     "Only 101, 102"
    ],
    "title": "Only Matches Survive"
   },
   "example": "Customers are 1 Asha, 2 Ben, and 3 Cara, while order 101 belongs to customer 1, order 102 belongs to customer 2, and order 103 belongs to customer 4. The join returns order 101 (1200, completed) with Asha and order 102 (amount missing, pending) with Ben. Order 103 (45, completed) disappears because customer 4 is absent, and Cara disappears because she has no order.",
   "exercise": "Create the orders and customers from the example, run the INNER JOIN, and note which rows vanish from each side. Then add customer 4, run the query again, and explain why order 103 returns while Cara still does not.",
   "explanation": "An INNER JOIN combines two tables by matching values in a shared key, such as customer_id. A row appears in the result only when that key finds a partner in the other table. Unmatched rows from either side are left out, with no error and no placeholder row. This makes INNER JOIN useful for clean matched records, but risky when missing reference data should still be reported. Checking row counts before and after the join helps reveal silent loss.",
   "idea": "An INNER JOIN keeps only rows with a match on both sides, so unmatched rows disappear without warning.",
   "interviewA": "I would compare row counts and use an anti-join or LEFT JOIN with a NULL check to list the unmatched orders and customers. Then I would check for missing reference data, mistyped keys, and NULL join keys, because NULL never matches NULL. I would also check duplicate keys on the lookup side, since duplicates can multiply rows rather than remove them. The join stays INNER only if the business rule truly requires a match on both sides.",
   "interviewQ": "Your INNER JOIN returns fewer rows than the orders table, yet no error occurs. How do you investigate whether that loss is correct?",
   "notice": [
    "Notice order 103 vanishes without a matching customer.",
    "Notice Cara vanishes without a matching order.",
    "Notice order 102 stays despite its missing amount."
   ],
   "picture": "Picture a dance floor where each order needs its customer as a partner. Anyone left without a partner quietly leaves the floor.",
   "teachBack": [
    "Why do order 103 and Cara both disappear from the result?",
    "Why does order 102 stay even though its amount is missing?",
    "How would you prove whether the lost rows are expected?"
   ],
   "videoVisual": "On a black background, two dark-glass tables glide towards each other and matching customer_id cells glow soft green. Rows 101 and 102 lock together in the centre, while order 103 and Cara dim and slide away as the voice asks where they went. Keep the frame clean, with no top labels, no dock, and no falling stars."
  },
  "databricks-1": {
   "code": "-- Lakehouse: a table on files\nCREATE TABLE orders (\n  order_id INT,\n  amount DECIMAL(10, 2),\n  status STRING\n)\nUSING DELTA\nLOCATION 's3://lake/orders/';\nINSERT INTO orders VALUES\n  (101, 1200, 'completed'),\n  (102, NULL, 'pending'),\n  (103, 45, 'completed');",
   "codeTitle": "lakehouse_orders.sql",
   "diagram": {
    "caption": "See clean tables, raw files, then both in one place.",
    "kind": "layers",
    "nodes": [
     "Warehouse: orders table",
     "Lake: raw files",
     "Lakehouse: both together"
    ],
    "title": "Warehouse, Lake, Lakehouse"
   },
   "example": "Orders 101 (1200, completed) and 103 (45, completed) fit neatly into a warehouse table for a revenue report. In a lake, the same orders could arrive as raw JSON files beside click logs, including order 102 (amount missing, pending), with no clean table yet. In a lakehouse, those files stay in storage, but a table layer presents them as one governed orders table that SQL can query.",
   "exercise": "Draw three boxes for warehouse, lake and lakehouse, and place orders 101, 102 and 103 plus a click log in each one. Then write one sentence for each box saying what is easy and what is hard there.",
   "explanation": "A data warehouse stores data as clean, structured tables that are ready for SQL reports, but it is less suited to raw or messy files. A data lake stores raw files cheaply in their original form, including tables, JSON, images and clicks, but finding trustworthy data can become hard. A lakehouse keeps those files in open storage and adds a table layer on top, with schema, transactions and governance. That means one copy of the data can serve both reporting and machine learning without copying it between systems. The trade-off is that the table layer adds management and tooling, while a plain lake is simpler to dump data into.",
   "idea": "A warehouse stores clean tables, a lake stores raw files, and a lakehouse gives you tables on top of files.",
   "interviewA": "I would choose a lakehouse when the same data must serve SQL reporting and data science, and copying it between systems adds cost and delay. It keeps data in open file storage while adding schema enforcement, transactions and governance through the table layer. A warehouse can still suit tightly governed reporting alone, and a plain lake can suit cheap raw landing. The choice depends on query needs, governance and how much platform management the team can support.",
   "interviewQ": "When would you choose a lakehouse over a separate warehouse and lake?",
   "notice": [
    "Notice the warehouse shows a tidy orders table.",
    "Notice the lake shows raw files, not tables.",
    "Notice the lakehouse keeps both together."
   ],
   "picture": "Think of a warehouse as labelled shelves, a lake as a storage yard, and a lakehouse as labelled shelves built in the yard. You keep cheap storage, but you can still find things quickly.",
   "teachBack": [
    "What does a warehouse store, and what is it best for?",
    "What does a lake store, and what can go wrong there?",
    "How does a lakehouse combine tables and files?"
   ],
   "videoVisual": "On a black background, three dark-glass panels appear side by side: a tidy orders table, a pile of raw files, and the same files with a glowing table outline above them. The table rows glow in the warehouse panel, the files drift loosely in the lake panel, then both align and glow together in the lakehouse panel as the voice points out tables, files, and both together."
  },
  "sql-1": {
   "code": "-- Two columns, in this order\nSELECT order_id, amount\nFROM orders;\n\n-- Rename for the reader\nSELECT\n    order_id AS id,\n    amount AS order_amount,\n    status\nFROM orders;",
   "codeTitle": "select_columns.sql",
   "commonMistakes": [
    {
     "fix": "Name the needed columns so the output shape stays stable when the source table gains a column.",
     "mistake": "Using SELECT * in a saved production pipeline because it is quicker to type."
    },
    {
     "fix": "Remember that SELECT only shapes the result, while the stored orders keep every column and value.",
     "mistake": "Thinking SELECT changes or deletes columns in the stored table."
    },
    {
     "fix": "Separate columns with commas and write AS openly, as in amount AS order_amount.",
     "mistake": "Forgetting a comma, so one column name is read as an alias for another."
    },
    {
     "fix": "Arithmetic with NULL normally returns NULL, so handle missing amounts deliberately when zero is truly intended.",
     "mistake": "Expecting a calculated column to turn a NULL amount into zero."
    }
   ],
   "deepDive": [
    {
     "body": "A table stores rows with named columns, and SELECT names the columns to return. This choice is called projection. It does not change the stored orders, remove rows, or fill missing values. Order 101 still has amount 1200, order 102 still has a NULL amount, and order 103 still has amount 45.\n\nThe database reads the named columns and builds a result table with that shape. Unnamed columns simply stay out of the result. That separation matters because storage can hold customer details, timestamps, and internal flags while a report receives only order_id and amount. A narrow result is easier to read, check, and pass to the next tool.",
     "diagram": {
      "caption": "All three rows remain while only two columns are returned.",
      "kind": "table",
      "nodes": [
       "stored orders",
       "choose two columns",
       "101, 1200",
       "102, NULL",
       "103, 45"
      ],
      "title": "Projection Keeps Rows"
     },
     "heading": "What Projection Really Means"
    },
    {
     "body": "The order written after SELECT becomes the order in the result. Writing status before amount shows status in the leftmost result column, even when amount sits earlier in the stored table. The values do not move between rows. Order 101 remains completed with 1200, and order 103 remains completed with 45.\n\nAn alias gives a result column a clearer name for that query. Writing amount AS order_amount changes the heading, not the stored column name or its values. Aliases help dashboards and downstream code when source names are vague. Use AS openly, because bare aliases can be misread when a comma is missing.",
     "diagram": {
      "caption": "The written list controls both result order and result headings.",
      "kind": "flow",
      "nodes": [
       "status, amount",
       "amount AS order_amount",
       "completed, 1200",
       "pending, NULL"
      ],
      "title": "Order Then Alias"
     },
     "heading": "Column Order And Aliases"
    },
    {
     "body": "SELECT * asks for every column currently in the table. That is handy while exploring an unfamiliar orders table in a notebook. It becomes risky in saved pipelines because a new column can quietly enter the output. A downstream job expecting three columns may then receive four and fail or write the wrong shape.\n\nExtra columns also cost reading, memory, and network time, especially with wide text or nested fields. Naming columns makes the contract visible during review. A reader can see that the job needs order_id, amount, and status, rather than guessing. Exploration can be broad, while production queries should be deliberate and stable.",
     "diagram": {
      "caption": "A new stored column can silently change a star result.",
      "kind": "quality",
      "nodes": [
       "SELECT *",
       "new column arrives",
       "output shape changes",
       "downstream job breaks"
      ],
      "title": "Star Hides Shape"
     },
     "heading": "Why SELECT Star Hurts"
    },
    {
     "body": "SELECT can also return a value worked out from stored columns. Writing amount * 2 AS double_amount gives 2400 for order 101 and 90 for order 103. Order 102 gives NULL, because arithmetic with a missing amount stays missing. The stored amount remains unchanged, since the expression only shapes the result.\n\nA constant can be selected too, such as 'EUR' AS currency, repeating the same label on every row. CASE expressions can turn status into a friendlier label without editing source data. Keep expressions readable and alias them clearly. When logic grows complex, test the NULL case beside the normal cases before trusting it.",
     "diagram": {
      "caption": "Expressions create result values while stored amounts stay unchanged.",
      "kind": "flow",
      "nodes": [
       "amount values",
       "amount * 2",
       "101 gives 2400",
       "102 gives NULL",
       "103 gives 90"
      ],
      "title": "Calculated Result Columns"
     },
     "heading": "Expressions Create New Columns"
    },
    {
     "body": "In columnar formats such as Parquet, naming fewer columns can mean reading far less data from storage. The engine can skip whole column chunks that the query never asks for. This saving grows when orders carry many wide columns and only amount is needed. In row formats, the saving may be smaller, yet less data still crosses the network.\n\nExplicit columns also protect privacy and cost control. A query needing status should not drag customer email addresses into logs, extracts, or a dashboard. Senior engineers treat the column list as a contract with readers and systems downstream. It states what is needed, what may be shared, and what should stay untouched.",
     "diagram": {
      "caption": "Columnar storage can skip column chunks the query never requests.",
      "kind": "formats",
      "nodes": [
       "Parquet orders",
       "request amount only",
       "skip other chunks",
       "smaller result moves"
      ],
      "title": "Reading Fewer Columns"
     },
     "heading": "Columns At Production Scale"
    }
   ],
   "diagram": {
    "caption": "See three order rows shrink to only the requested columns.",
    "kind": "table",
    "nodes": [
     "orders table",
     "order_id, amount",
     "101, 1200",
     "102, NULL",
     "103, 45"
    ],
    "title": "Choosing Columns Visually"
   },
   "example": "From orders, SELECT order_id, amount returns three rows with two columns. Order 101 shows 1200, order 102 shows NULL because its amount is missing, and order 103 shows 45. The status column is absent from the result, although completed and pending remain stored in the table.",
   "exercise": "Spend five minutes writing three queries against orders: one with amount only, one with status before amount, and one renaming amount AS order_amount. Predict each result for orders 101, 102, and 103 before running it, then compare the column order, headings, and NULL.",
   "explanation": "SELECT lists the columns a query returns from a table, and this choice is called projection. The database builds a result with those columns in the written order, while unnamed columns stay out. Aliases can rename a column for the result, and expressions can create a calculated column from stored values. Choosing columns does not remove rows, change stored data, or replace a NULL with zero. Naming columns deliberately keeps results clear, stable, and cheaper to move than asking for everything.",
   "idea": "SELECT chooses which columns appear in the result, without changing the stored table.",
   "interviewA": "I would name the columns because the list acts as a stable contract for downstream jobs. If a new column appears upstream, SELECT * can change the output shape without any code review. Naming columns also avoids reading and moving data the job does not need, which matters with wide tables. I still use SELECT * briefly while exploring, then replace it before saving the query.",
   "interviewQ": "Why would you avoid SELECT * in a production pipeline, even when you need most columns?",
   "interviewQuestions": [
    {
     "answer": "I would name the columns because the list acts as a stable contract for downstream jobs. If a new column appears upstream, SELECT * can change the output shape without any code review. Naming columns also avoids reading and moving data the job does not need, which matters with wide tables. I still use SELECT * briefly while exploring, then replace it before saving the query.",
     "followUp": "What would you do if the downstream job genuinely needed every current column?",
     "question": "Why would you avoid SELECT * in a production pipeline, even when you need most columns?"
    },
    {
     "answer": "Projection chooses which columns appear in the result, such as order_id and amount from orders. Filtering chooses which rows appear, and that is normally the job of WHERE. A query can do both, returning fewer columns and fewer rows at the same time. Keeping the two ideas separate makes query behaviour much easier to reason about.",
     "followUp": "Which clause would you add to return only completed orders?",
     "question": "What is projection in SQL, and how is it different from filtering rows?"
    },
    {
     "answer": "Yes, because the result columns appear in the order written after SELECT. That order can matter to dashboards, files, and code that reads positions rather than names. It does not change the stored table or move values between rows. A stable, deliberate order makes outputs easier to compare and review.",
     "followUp": "Why is reading result columns by name safer than reading them by position?",
     "question": "Does the order of columns in SELECT matter if the same columns are chosen?"
    },
    {
     "answer": "The dashboard query probably used SELECT *, so the new upstream column entered the result automatically. I would replace the star with the explicit columns the dashboard needs. I would also check logs and extracts, because the email address may have travelled further than intended. A schema check on the output would help catch the next silent change.",
     "followUp": "How would you stop sensitive columns reaching a dashboard in future?",
     "question": "A dashboard suddenly shows an extra customer_email column after an upstream change. What likely happened, and how would you fix it?"
    },
    {
     "answer": "Use this query: SELECT order_id, status, amount AS order_amount FROM orders; It returns order 101 as completed with 1200, order 102 as pending with NULL, and order 103 as completed with 45. The alias changes only the result heading, not the stored amount column.",
     "followUp": "How would you add a calculated column showing twice each amount?",
     "question": "Write a query returning order_id, status, and amount renamed as order_amount from orders."
    },
    {
     "answer": "Parquet stores values column by column, so the engine can read only the column chunks named in SELECT. Unrequested wide columns can be skipped rather than decoded and moved across the network. This is often called column pruning, and the saving grows with table width and data volume. The benefit is smaller when the query truly needs nearly every column.",
     "followUp": "What other Parquet feature could help the engine skip data before reading it?",
     "question": "Why can choosing fewer columns make a query much faster on Parquet data?"
    }
   ],
   "notice": [
    "Notice order 102 keeps its NULL amount.",
    "Notice status disappears when it is not selected.",
    "Notice column order follows the SELECT list.",
    "Notice stored orders remain unchanged after selecting."
   ],
   "picture": "Imagine a wide spreadsheet behind glass, and SELECT as choosing which columns to photocopy. The original sheet stays complete, while your copy shows only order_id and amount.",
   "practiceQuestions": [
    {
     "hint": "Think about the difference between a result and the stored table.",
     "modelAnswer": "It returns a result with order_id and amount for each row, in that column order. It does not change, delete, or rearrange the stored orders table, and unnamed columns such as status simply stay out of the result.",
     "question": "In your own words, what does SELECT order_id, amount FROM orders do to the stored orders table?"
    },
    {
     "hint": "Follow the written column order and keep the missing amount missing.",
     "modelAnswer": "The result has status first and amount second. Order 101 gives completed and 1200, order 102 gives pending and NULL, and order 103 gives completed and 45.",
     "question": "Predict the result of SELECT status, amount FROM orders for orders 101, 102, and 103."
    },
    {
     "hint": "Use AS to rename the result heading.",
     "modelAnswer": "SELECT order_id, amount AS order_amount FROM orders;",
     "question": "Write a query that returns order_id and amount renamed as order_amount from orders."
    },
    {
     "hint": "Look closely at what separates the two column names.",
     "modelAnswer": "The comma is missing, so amount can be read as an alias for order_id and only one result column appears. The fix is SELECT order_id, amount FROM orders, or SELECT order_id AS id, amount FROM orders if renaming was intended.",
     "question": "Spot the bug: SELECT order_id amount FROM orders. What goes wrong, and what is the fix?"
    },
    {
     "hint": "Choose for the report need, not for everything available.",
     "modelAnswer": "It should select only order_id and status. Naming those columns keeps the report stable, avoids moving unneeded data, and stops customer_email reaching a report that has no need for it.",
     "question": "A weekly report needs only order_id and status, but the orders table also holds customer_email. Which columns should the saved query select, and why?"
    },
    {
     "hint": "One of the three amounts is missing.",
     "modelAnswer": "Order 101 gives 2400, order 102 gives NULL because arithmetic with NULL stays NULL, and order 103 gives 90. The stored amount values do not change, because the expression only creates a result column.",
     "question": "Predict amount * 2 AS double_amount for orders 101, 102, and 103, and say whether stored amount changes."
    }
   ],
   "teachBack": [
    "What does projection mean, and what does SELECT leave unchanged?",
    "Why is SELECT * useful while exploring but risky in production?",
    "What happens to order 102 when you select or calculate from its amount?"
   ],
   "videoVisual": "On a black dark-glass surface, a wide orders table glows softly, then the order_id and amount columns lift forward while status and customer columns fade back. Three rows settle into a narrow result card showing 101 with 1200, 102 with a hollow glowing NULL, and 103 with 45, while the original table remains complete behind it. The voice points out that rows stay, columns are chosen, and nothing stored has changed."
  },
  "python-1": {
   "code": "order_id = 101\norder_amount = 1200\norder_status = \"completed\"\nis_completed = True\nprint(order_id)\nprint(order_amount)\nprint(order_status)\nprint(type(order_amount))\norder_id = 102\norder_amount = None\norder_status = \"pending\"\nprint(order_id, order_amount, order_status)",
   "codeTitle": "variables_and_types.py",
   "commonMistakes": [
    {
     "fix": "Say it aloud as order_id gets 101, meaning the name now points to that value.",
     "mistake": "Reading order_id = 101 as a maths equality instead of assignment."
    },
    {
     "fix": "Quotes make it text, so remove them for a number or convert text deliberately with int() or float().",
     "mistake": "Writing order_amount = '1200' with quotes and then expecting numeric addition."
    },
    {
     "fix": "Use None for missing, because 0 claims the amount is known and empty text is still a string value.",
     "mistake": "Using 0 or empty text for order 102 when its amount is missing."
    },
    {
     "fix": "Use clear snake_case names such as order_amount, and leave built-in names free for their tools.",
     "mistake": "Using vague names like x, or reusing built-in names like type, for variables."
    }
   ],
   "deepDive": [
    {
     "body": "When you write order_id = 101, Python creates the integer value 101 and attaches the name order_id to it. The equals sign means assignment, not a maths claim that both sides are equal. Later, order_amount = 1200 gives another name its own value, while order_status = 'completed' attaches a name to text.\n\nReading the name gives you the value it currently points to, so print(order_id) shows 101 on screen. You can point the same name at a new value later, for example when you move from order 101 to order 103. The old value is not edited in place; the name simply moves.",
     "diagram": {
      "caption": "See each name pointing at the value it currently holds.",
      "kind": "structure",
      "nodes": [
       "order_id = 101",
       "order_amount = 1200",
       "status = 'completed'"
      ],
      "title": "Assignment attaches names"
     },
     "heading": "A name points to value"
    },
    {
     "body": "Python values carry a type, which tells Python what the value is and what you may do with it. An int holds whole numbers such as 101 and 1200, a float holds decimal numbers such as 45.0, and a str holds text such as 'pending'. A bool holds True or False, for example is_completed = True for order 101.\n\nNone is its own type, NoneType, and it means a value is missing. Order 102 has no amount yet, so order_amount = None is honest, while 0 would wrongly claim the amount is known to be zero. Use type(order_amount) whenever you need Python to tell you what you are holding.",
     "diagram": {
      "caption": "See how the same-looking data means different things by type.",
      "kind": "table",
      "nodes": [
       "101 is int",
       "'pending' is str",
       "True is bool",
       "None is missing"
      ],
      "title": "Types carry meaning"
     },
     "heading": "The five basic types"
    },
    {
     "body": "Types matter because operations depend on them. Adding numbers gives a number, so 1200 + 45 gives 1245, but adding text joins it, so '1200' + '45' gives '120045'. Trying 1200 + '45' raises a TypeError, because Python will not guess whether you meant maths or joining text.\n\nThis protects you, but it also means dirty input must be cleaned before use. Amounts read from a CSV file often arrive as text, even when they look numeric. Convert them deliberately with int() or float(), and decide what to do with missing amounts before any total is calculated.",
     "diagram": {
      "caption": "See how type changes what the plus sign does.",
      "kind": "flow",
      "nodes": [
       "1200 + 45",
       "gives 1245",
       "'1200' + '45'",
       "gives '120045'"
      ],
      "title": "Same plus, different result"
     },
     "heading": "Types decide what works"
    },
    {
     "body": "Names may contain letters, numbers and underscores, but they must not start with a number, and they cannot contain spaces. Python is case-sensitive, so Order_id and order_id are different names. Clear snake_case names such as order_amount and is_completed tell the reader what the value means without a comment.\n\nAvoid names that hide meaning, such as x, data2 or temp, especially in pipeline code that other people will maintain. Also avoid reusing built-in names such as type, list or id for your own variables, because you then lose easy access to those tools. A good name is small documentation that travels with the value.",
     "diagram": {
      "caption": "See clear, vague and invalid names side by side.",
      "kind": "structure",
      "nodes": [
       "order_amount is clear",
       "x is vague",
       "2order is invalid",
       "type is built-in"
      ],
      "title": "Clear names help"
     },
     "heading": "Naming rules and habits"
    },
    {
     "body": "In data engineering, types are a contract about what a column means. An order amount should be numeric, a status should be text from a small allowed set, and a missing amount for order 102 should stay None until it is known. If amounts arrive as text, sums, sorting and joins can all quietly go wrong.\n\nPython itself is dynamically typed, so a name can later point to a value of a different type, but production code should not rely on that freedom. Type hints such as order_amount: float | None state your intent clearly, even though Python does not enforce them at run time. Clear types, checked early, stop small input problems becoming wrong reports.",
     "diagram": {
      "caption": "See text converted early while missing stays missing.",
      "kind": "flow",
      "nodes": [
       "CSV text '1200'",
       "convert to number",
       "None stays missing",
       "safe total"
      ],
      "title": "Types protect pipelines"
     },
     "heading": "Types in data pipelines"
    }
   ],
   "diagram": {
    "caption": "See each name attached to a value with its own type.",
    "kind": "structure",
    "nodes": [
     "order_id = 101",
     "amount = 1200",
     "status = 'completed'",
     "missing = None"
    ],
    "title": "Names point to values"
   },
   "example": "For order 101, order_amount = 1200 and order_status = 'completed', so printing both shows 1200 and completed. For order 102, order_amount = None and order_status = 'pending', which says the amount is missing rather than zero. Order 103 then reuses the same names with 45 and 'completed', showing that a name can move to a new value.",
   "exercise": "Spend five minutes creating variables for order 103, with amount 45 and status 'completed', then print each value with its type. Then change the amount to None, print it again, and write one sentence on why None is not the same as 0.",
   "explanation": "A variable is a name you attach to a value so you can use that value again by name. Writing order_id = 101 attaches the name order_id to the integer 101, and print(order_id) shows 101 on screen. Every value also has a type, such as int for whole numbers, str for text, bool for True or False, and None for a missing value. The type decides what Python will let you do, so 1200 + 45 is maths while '1200' + '45' joins text. Clear names and honest types matter because they stop missing or text values being treated as real amounts in a pipeline.",
   "idea": "A variable is a clear name attached to a typed value, such as 101, 'completed' or None.",
   "interviewA": "A variable is a name bound to a value, and the value itself carries a type such as int, str, bool or NoneType. Python is dynamically typed, so the name can be rebound, but operations still check the type of the value at run time. In pipelines, amounts often arrive as text from CSV, so I convert them explicitly and keep genuinely missing amounts, like order 102, as None. That prevents silent errors in sums, sorting and joins.",
   "interviewQ": "In Python, what is a variable, and why do types matter when data arrives from a file?",
   "interviewQuestions": [
    {
     "answer": "A variable is a name bound to a value, and the value itself carries a type such as int, str, bool or NoneType. Python is dynamically typed, so the name can be rebound, but operations still check the type of the value at run time. In pipelines, amounts often arrive as text from CSV, so I convert them explicitly and keep genuinely missing amounts, like order 102, as None. That prevents silent errors in sums, sorting and joins.",
     "followUp": "How would you check the type of a value while debugging?",
     "question": "In Python, what is a variable, and why do types matter when data arrives from a file?"
    },
    {
     "answer": "An int is a whole number such as order_id 101 or amount 1200, while a float holds decimals such as 45.0. A str holds text such as 'completed', and a bool holds True or False, such as is_completed for order 101. None means missing, which fits the amount for pending order 102. Choosing the right type states what the data means and controls which operations are allowed.",
     "followUp": "When would money need a decimal type rather than a float?",
     "question": "What is the difference between int, float, str, bool and None, using order data as examples?"
    },
    {
     "answer": "It fails with a TypeError because Python will not add an int and a str or guess which meaning you wanted. If '45' came from a file and should be numeric, convert it explicitly before adding, as in total = 1200 + int('45'). In real pipeline code I would also handle a missing value such as None for order 102 before conversion. That keeps the conversion visible and avoids hiding bad input.",
     "followUp": "What happens if you try int(None) or int('pending') instead?",
     "question": "This code fails: total = 1200 + '45'. Why, and how do you fix it safely?"
    },
    {
     "answer": "Dynamic typing means a name such as order_amount can later point to a value of a different type. A hint such as order_amount: float | None documents the intended contract for readers and tools. Python does not enforce that hint at run time, so it will not stop a wrong assignment by itself. Static checkers and careful tests are what turn the hint into real protection.",
     "followUp": "Where would you still validate types at run time in a pipeline?",
     "question": "Python is dynamically typed, so what do type hints actually give you?"
    },
    {
     "answer": "I treat the file as untrusted text and apply an explicit schema, converting amounts to a numeric type and empty amounts to None. Rows that fail conversion are quarantined or reported rather than silently becoming zero. Status values are checked against an allowed set such as 'completed' and 'pending'. Checking types at the boundary stops one bad file from corrupting totals, sorting and joins downstream.",
     "followUp": "How would you report how many rows failed conversion?",
     "question": "A CSV feed gives amounts as text and some amounts are empty. How do you handle that at scale?"
    },
    {
     "answer": "Store the missing amount as None and test it with is not None before printing or using it in maths. Using is not None is clearer than a truthiness check, because a real amount of 0 would also be falsy. The code is:\norder_id = 102\norder_amount = None\norder_status = 'pending'\nif order_amount is not None:\n    print(order_id, order_amount)\nelse:\n    print(order_id, 'amount missing', order_status)",
     "followUp": "Why is checking is None safer than checking == None here?",
     "question": "Write Python that stores order 102 with a missing amount and prints it only if the amount is known."
    }
   ],
   "notice": [
    "Notice order 102 uses None, not zero.",
    "Notice quotes make 'completed' text, not a name.",
    "Notice each name points to one value.",
    "Notice 1200 has no quotes, so numeric."
   ],
   "picture": "Think of labelled jars on a shelf, each holding one thing. The label is the name, and what sits inside, number, text or nothing, is the typed value.",
   "practiceQuestions": [
    {
     "hint": "Think about the labelled jar, what is inside it, and what kind of thing that is.",
     "modelAnswer": "order_id is the name, 101 is the value it points to, and int is the type of that value. The name lets you refer to the value later, while the type tells Python it is a whole number and can be used in maths.",
     "question": "In your own words, what is the difference between a name, a value and a type in order_id = 101?"
    },
    {
     "hint": "Ask which value the name points to at the moment of printing.",
     "modelAnswer": "It prints 45, then <class 'int'>. Reassigning order_amount moved the name from 1200 to 45, and 45 is still an int.",
     "question": "Predict the output: order_amount = 1200, then order_amount = 45, then print(order_amount) and print(type(order_amount))."
    },
    {
     "hint": "Use three clear snake_case names and quotes only around the text.",
     "modelAnswer": "order_id = 103\norder_amount = 45\norder_status = 'completed'\nprint(order_id, order_amount, order_status)\nThis prints: 103 45 completed",
     "question": "Write Python for order 103 with amount 45 and status 'completed', then print all three values."
    },
    {
     "hint": "Look closely at the quotes around 45.",
     "modelAnswer": "The quotes make '45' a str, so adding it to the int 1200 raises a TypeError. Fix it by storing a number, order_amount = 45, or by converting text deliberately with total = 1200 + int(order_amount).",
     "question": "Spot the bug: order_amount = '45' and then total = 1200 + order_amount. What happens and how do you fix it?"
    },
    {
     "hint": "Ask whether the amount is known to be nothing, or simply not known yet.",
     "modelAnswer": "order_amount should hold None, because the amount is unknown. Using 0 would claim the amount is known to be zero and would quietly pull down any total or average.",
     "question": "Order 102 is pending and its amount is missing. Which value should order_amount hold, and why not 0?"
    },
    {
     "hint": "One plus joins text, and the other plus does maths after conversion.",
     "modelAnswer": "The text version prints 120045, because adding strings joins them. The converted version prints 1245, because int('1200') is the number 1200 and 1200 + 45 is 1245.",
     "question": "Predict both results: print('1200' + '45') and print(int('1200') + 45)."
    }
   ],
   "teachBack": [
    "What does order_id = 101 actually do, in plain words?",
    "Why is None the right value for order 102, and not 0?",
    "Why does '1200' + '45' give a different result from 1200 + 45?"
   ],
   "videoVisual": "On a black dark-glass background, three soft glowing cards slide in for orders 101, 102 and 103, each showing a name, an arrow and a value. The arrow for order 101 glows as the voice names the variable, then the quotes around 'completed' brighten to show text. Order 102 shows an empty outlined space pulsing gently for None, while 1200 and 45 glow as numbers and join into a total."
  },
  "sql-2": {
   "code": "SELECT order_id, amount\nFROM orders\nWHERE status = 'completed';\n\n-- order_id | amount\n-- 101      | 1200\n-- 103      | 45\n-- (102 is pending, so it never comes back)",
   "codeTitle": "where_filter.sql",
   "diagram": {
    "caption": "The condition tests every row; only completed orders pass.",
    "kind": "table",
    "nodes": [
     "All orders",
     "WHERE completed",
     "101 and 103"
    ],
    "title": "Filter the rows"
   },
   "example": "Run SELECT order_id, amount FROM orders WHERE status = 'completed' and the bouncer checks all three orders: 101 passes with 1200, 103 passes with 45, and 102 is turned away because it is still pending. The result is exactly the clean pair every total wants — and notice the missing amount never even reached the answer.",
   "exercise": "Write a query returning only pending orders. Then write one returning orders with amount greater than 100. For each, say out loud which of 101, 102, 103 pass before you run it.",
   "explanation": "WHERE filters rows by a condition that is tested against every row in the table: rows where the condition is true are returned, rows where it is false are left out, and the original table is never changed. It pairs with SELECT, which chooses the columns, so together they answer the two basic questions of SQL — which columns, and which rows. One subtlety matters immediately: a comparison against NULL is never true, not even NULL = NULL, because NULL means unknown rather than a value, so missing data needs IS NULL to be found. Filtering early is also a performance habit, since every row WHERE removes is a row the rest of the query never has to carry.",
   "idea": "WHERE keeps only the rows that pass your condition — the rest never come back.",
   "interviewA": "WHERE filters individual rows before any grouping happens; HAVING filters groups after GROUP BY and aggregation. So WHERE status = 'completed' removes pending orders row by row, while HAVING COUNT(*) > 10 keeps only groups with more than ten rows. Using WHERE where possible is also faster, because fewer rows reach the aggregation.",
   "interviewQ": "What is the difference between WHERE and HAVING?",
   "notice": [
    "Notice order 102 turned away — pending fails the condition.",
    "SELECT picked the columns; WHERE picked the rows.",
    "NULL never equals anything — use IS NULL to find it."
   ],
   "picture": "A bouncer at a door with one instruction: only completed orders get in. Every row is checked against the rule; the ones that pass walk through, the rest turn away. WHERE is that bouncer.",
   "teachBack": [
    "What does WHERE test, and what happens to rows that fail?",
    "Why does order 102 not appear in the completed result?",
    "How do you find rows where amount is missing?"
   ],
   "videoVisual": "Black background. Orders 101, 102, 103 drift towards a glowing gate labelled by the condition. The gate opens for 101 and 103, which settle into a clean table; 102 pauses at the gate, dims, and slides aside while the voice explains it was pending."
  },
  "concepts-1": {
   "code": "orders = [\n    {\"order_id\": 101, \"amount\": 1200, \"status\": \"completed\"},\n    {\"order_id\": 102, \"amount\": None, \"status\": \"pending\"},\n    {\"order_id\": 103, \"amount\": 45,   \"status\": \"completed\"},\n]\n\nfor order in orders:\n    print(order)",
   "codeTitle": "what_is_data.py",
   "example": "Someone buys a phone for 1200 and pays: that single moment becomes order 101, amount 1200, status completed — one row. Order 103 is the same shape with amount 45, but order 102 is still pending and its amount is missing, so a sales total that blindly adds the column would silently be wrong. That one empty cell is why pipelines need cleaning and checks.",
   "exercise": "Write down 5 events from your own day (woke up, made coffee, sent a message…). For each, note what happened, when, and one number about it. You just designed a tiny table — that is data engineering in miniature.",
   "explanation": "Data is a recorded fact about something that happened: when an event occurs, we write down its details as values, and that record is data. One recorded event becomes one row, each kind of fact becomes one column, and many rows sharing the same columns form a table — which is why data can be searched, summed and compared. Real data is rarely perfect, though: values go missing, formats drift, and duplicates creep in, and turning that mess into tables other people can trust is exactly the data engineer's job. Data also comes in shapes, from neat structured tables, to flexible semi-structured JSON, to unstructured photos and free text.",
   "idea": "Data is a recorded fact about something that happened.",
   "interviewA": "Data is recorded facts about events. On its own it is messy — missing values, duplicates, mixed formats. Data engineering turns raw records into trusted, organised tables that analysts and products can rely on.",
   "interviewQ": "What is data, and why does it need engineering?",
   "notice": [
    "Everyday events — a tap, an order, a payment — turn into rows.",
    "Order 101 is complete; order 102 is pending with a missing amount.",
    "The same three orders will follow us through many episodes."
   ],
   "picture": "Someone orders a phone. In that one moment, several facts are born: who ordered, what they ordered, how much it cost, when it happened, and whether it was paid. Write those facts down, and you have data. Data is simply life, recorded.",
   "teachBack": [
    "In your own words, what is data?",
    "What is the difference between an event and a row?",
    "Why is order 102 a problem, and whose job is it to fix it?"
   ],
   "videoVisual": "Black background. A soft tap of light becomes order 101, then settles into a glowing row. Orders 102 and 103 join it; the three rows align into a clean dark-glass table. Order 102's empty amount cell pulses gently amber while the voice points it out."
  },
  "pyspark-1": {
   "code": "from pyspark.sql import SparkSession\n\nspark = SparkSession.builder.appName(\"why-spark\").getOrCreate()\n\norders = spark.read.csv(\"orders.csv\", header=True)\n\nprint(orders.count())   # Spark spreads this counting\n                        # across every executor",
   "codeTitle": "why_spark.py",
   "example": "Our three orders — 101 for 1200, 102 pending, 103 for 45 — fit on one laptop without breaking a sweat, so Spark would be pure overhead. But imagine three billion orders: one machine runs out of memory, while a hundred executors each count their own slice of partitions and the driver adds up a hundred small numbers into the final total.",
   "exercise": "Check the size of a file on your laptop and your machine's RAM. Then answer: if your orders file were 500 GB, which step breaks first on one machine — storing it, loading it into memory, or counting it? Write one sentence for each.",
   "explanation": "Spark exists for the moment data outgrows one computer: a single machine has limited memory and does one thing at a time, so instead of buying a bigger machine, Spark spreads the work across many. It splits the data into slices called partitions, sends each slice to a worker machine called an executor, and they all process their slice at the same time before the partial answers are combined. You still write ordinary Python through PySpark — you describe what should happen, and Spark decides how to spread it. The cost of this power is coordination: moving data between machines (a shuffle) is slow, so good Spark code moves data as little as possible, and for small data plain Python is simply faster.",
   "idea": "Spark splits one big job across many machines, so data too large for one computer still gets processed.",
   "interviewA": "When the data no longer fits comfortably in one machine's memory, or the processing time on one machine misses the deadline. For small data, pandas is simpler and faster because Spark's coordination overhead is not worth it. The senior answer names the threshold, not just the tool.",
   "interviewQ": "When would you use Spark instead of plain Python or pandas?",
   "notice": [
    "Three orders fit on one machine; three billion do not.",
    "The data is split into partitions before any work happens.",
    "You write Python once; Spark decides how to spread it."
   ],
   "picture": "Imagine counting every order your company has ever received — not three orders, but three billion. One laptop would take days and run out of memory. Now imagine a hundred laptops, each counting its own slice, then adding the answers together. That is Spark.",
   "teachBack": [
    "What two limits does one machine hit as data grows?",
    "What is a partition, in one sentence?",
    "Why is Spark the wrong tool for our three orders?"
   ],
   "videoVisual": "One small glowing machine tries to hold a growing river of order rows and starts to strain. The river splits into calm parallel streams, each flowing into its own machine; the partial counts merge back into one number. Orders 101, 102, 103 ride the first stream."
  },
  "dsa-1": {
   "code": "amounts = [1200, 45, 300]   # input\n\nlargest = amounts[0]\nfor amount in amounts:\n    if amount > largest:\n        largest = amount\n\nprint(largest)              # output: 1200",
   "codeTitle": "algorithm.py",
   "example": "To find the largest order amount in [1200, 45, 300], remember the first value, 1200, then compare each next value against it and keep whichever is bigger. Neither 45 nor 300 beats 1200, so the output is 1200 — the same answer on every run, because every step was decided before the recipe started.",
   "exercise": "Write the recipe, in plain words, for finding the smallest amount in [1200, 45, 300] — input, steps, output. Then change one step on purpose and see how the answer breaks. That fragility is why precision matters.",
   "explanation": "An algorithm is a precise recipe that turns an input into an output: it takes something in, follows steps decided completely in advance, and produces a result, with no guessing anywhere. The same problem usually has many possible algorithms, so choosing well is the real skill — a good algorithm is correct for every valid input and stays efficient in time and memory as the input grows, which is what Big O describes. Algorithms work on data structures, the containers that hold the data, so the two are really one subject: containers plus recipes, chosen together.",
   "idea": "An algorithm is a precise recipe of steps that turns an input into an output.",
   "interviewA": "An algorithm is a finite, precise sequence of steps that transforms an input into an output. A good one is correct for every valid input, and efficient in time and memory as the input grows — which we describe with Big O notation rather than stopwatch timings.",
   "interviewQ": "What is an algorithm, and how do you judge whether one is good?",
   "notice": [
    "The recipe never guesses: every step is decided in advance.",
    "The 'largest so far' value only changes when a bigger one appears.",
    "Same input, same output, every single run."
   ],
   "picture": "A cooking recipe says: take these ingredients, do these steps in this order, get this dish. An algorithm is the same idea for a computer — no tasting, no guessing, just steps so clear that a machine can follow them without understanding anything.",
   "teachBack": [
    "What are the three parts of every algorithm?",
    "Walk me through finding the largest amount, step by step.",
    "Two algorithms solve the same problem — what makes one better?"
   ],
   "videoVisual": "Three glowing amount cards — 1200, 45, 300 — pass one by one under a soft spotlight. A 'largest so far' marker sits on 1200 and never moves; 45 and 300 dim as they are compared and set aside. The final card glows: 1200."
  },
  "concepts-2": {
   "code": "orders = [\n    # order_id  amount  status      <- columns\n    (101,       1200,   \"completed\"),  # <- row\n    (102,       None,   \"pending\"),    # <- row\n    (103,       45,     \"completed\"),  # <- row\n]\n\namounts = [row[1] for row in orders]\nprint(amounts)   # one column, read downwards",
   "codeTitle": "table_row_column.py",
   "example": "Read across order 101 and you get one order's story: 1200, completed. Read down the amount column instead — 1200, missing, 45 — and you can total the completed sales as 1245, while order 102's empty cell shows the shape holding even when a value is absent.",
   "exercise": "Draw the orders table on paper. Circle one row, underline one column, and write the question each one answers. Then add a fourth order of your own — what must you fill in to keep the shape?",
   "explanation": "A table is a set of rows that all share the same columns: each row is one recorded event, and each column is one kind of fact repeated for every event, like amount or status. That shared shape is what makes data queryable — because every row has an amount column, you can ask for the sum of all amounts in one breath, and reading down a column answers a different question from reading across a row. Columns also carry types, so amount is a number and status is text, and broken type promises are a classic cause of pipeline failures. Almost everything in data engineering is tables going in and tables coming out, even when the storage underneath is files.",
   "idea": "A table is rows of events sharing the same columns of facts.",
   "interviewA": "A row is one recorded event; a column is one attribute across all events. It matters because storage and query engines are built around it — row stores fetch whole records fast, columnar formats like Parquet read single columns fast. Choosing wrong shows up directly in cost and speed.",
   "interviewQ": "What is the difference between a row and a column, and why does the distinction matter?",
   "notice": [
    "Order 101 is one row; amount is one column.",
    "Reading down the amount column answers a different question than reading across order 101.",
    "Order 102's empty cell sits in the amount column — the shape holds even when a value is missing."
   ],
   "picture": "Think of a notebook page ruled into a grid. Each line is one order. Each vertical column answers one question: which order, how much, what status. Read across for one order's story; read down for one fact across all orders.",
   "teachBack": [
    "Point at order 101: which part is the row, which part is a column?",
    "Why does a shared shape make a table queryable?",
    "What is a column type, and what breaks when it is violated?"
   ],
   "videoVisual": "A dark-glass table assembles cell by cell. One row glows and slides out — order 101's story — then returns. The amount column glows top to bottom, with order 102's empty cell pulsing amber."
  },
  "pyspark-2": {
   "code": "from pyspark.sql import SparkSession\nfrom pyspark.sql.functions import col\n\nspark = SparkSession.builder.appName(\"driver-executors\").getOrCreate()\norders = spark.read.csv(\"orders.csv\", header=True)\n\ncompleted = orders.filter(col(\"status\") == \"completed\")  # plan only\n\nprint(completed.count())  # action: executors now do the work",
   "codeTitle": "driver_executors.py",
   "example": "Suppose order 101 sits on one executor and orders 102 and 103 on another, and you ask how many orders are completed. Each executor counts its own slice — one completed on the first, one on the second — and only the tiny answer, 2, returns to the driver; collecting all the rows back instead is the classic beginner accident that crashes the driver at scale.",
   "exercise": "In the code above, mark which lines run on the driver and which describe work for executors. Then predict: what happens if you replace count() with collect() on a billion-row table?",
   "explanation": "In Spark the driver plans and the executors work: the driver is the program you write, which reads your PySpark code, builds an execution plan and schedules tasks, while holding almost no data itself. Executors are worker processes on the cluster machines, each processing its own partitions of the data in parallel — filtering, counting and transforming where the data already sits. Spark is also lazy, so writing a filter only records the plan; nothing runs until an action like count() asks for a result, and only that small result travels back to the driver. If an executor dies, the driver simply reassigns its partitions elsewhere, which is Spark's fault tolerance in one sentence.",
   "idea": "The driver plans and coordinates; executors do the actual data work.",
   "interviewA": "The driver runs the application, builds the execution plan and schedules tasks; executors run those tasks on data partitions and store cached data. If an executor fails, the driver reschedules its tasks on surviving executors and recomputes lost partitions from lineage, so the job continues.",
   "interviewQ": "Explain the driver and executors in Spark. What happens if an executor fails?",
   "notice": [
    "The driver coordinates; it does not process every order itself.",
    "Each executor works on its own partition, in parallel.",
    "Only the small final result returns to the driver."
   ],
   "picture": "A restaurant kitchen. The head chef reads the orders, plans who cooks what, and plates the final dish — but does not chop every onion. The cooks each handle their station. In Spark, the driver is the head chef; executors are the cooks.",
   "teachBack": [
    "What is the driver's job, and what is an executor's job?",
    "Why does filter() not run immediately?",
    "Why can collect() crash a job that count() survives?"
   ],
   "videoVisual": "One calm driver orb at the top sends three glowing partitions down to executor orbs below. Each executor lights up as it works on its orders; small result sparks travel back up and merge into a single number at the driver."
  },
  "concepts-3": {
   "code": "import pandas as pd\n\norders = pd.DataFrame([\n    {\"order_id\": 101, \"amount\": 1200, \"status\": \"completed\"},\n    {\"order_id\": 102, \"amount\": None, \"status\": \"pending\"},\n    {\"order_id\": 103, \"amount\": 45,   \"status\": \"completed\"},\n])\n\norders.to_csv(\"orders.csv\", index=False)      # plain text\norders.to_json(\"orders.json\", orient=\"records\")  # labelled text\norders.to_parquet(\"orders.parquet\")           # columnar, compressed",
   "codeTitle": "file_formats.py",
   "example": "Save orders 101, 102 and 103 in all three formats and ask for the total amount: the CSV and JSON readers scan every value including statuses they do not need, while the Parquet reader opens only the amounts — 1200 and 45, with 102 missing — and answers from that one column alone.",
   "exercise": "Save the three orders in all three formats and compare file sizes. Then open the CSV and JSON in a text editor — which one could you fix by hand, and which one would you never touch?",
   "explanation": "CSV, JSON and Parquet can hold exactly the same orders, but they store them very differently, and that shape decides speed, size and flexibility. CSV is plain text, one row per line, readable by every tool on Earth, yet it stores no types and reading one column means reading every line. JSON labels every value and allows nesting, which is why APIs speak it, but those repeated labels make it verbose for analytics. Parquet is binary and columnar — all amounts stored together, compressed, with the schema embedded in the file — so a query that needs only the amount column reads only that slice, often ten times less data off disk.",
   "idea": "CSV, JSON and Parquet can hold the same orders — but they store them very differently.",
   "interviewA": "CSV for simple, small, human-exchangeable data; JSON for APIs and nested or evolving structures; Parquet for analytical workloads, because columnar storage with compression and embedded schema means queries read only the columns they need, which cuts scan cost dramatically at scale.",
   "interviewQ": "CSV vs JSON vs Parquet — when do you use each?",
   "notice": [
    "Same three orders, three file shapes.",
    "In CSV and JSON the labels and commas repeat; Parquet stores each column once, together.",
    "The Parquet file is smaller, and a query opens only the columns it needs."
   ],
   "picture": "The same shopping list written three ways: a plain notebook page anyone can read, a set of labelled sticky notes, and a compressed filing cabinet only a machine opens. Same facts, different trade-offs.",
   "teachBack": [
    "What does CSV not store that Parquet does?",
    "Why is JSON natural for APIs but wasteful for analytics?",
    "A query needs only the amount column — why is Parquet faster?"
   ],
   "videoVisual": "The same three order rows fold into three glowing file shapes side by side: a plain text page, labelled nested cards, and a compact columnar block. A query beam touches only the amount column of the Parquet block, which lights up alone while the others scan fully."
  },
  "concepts-7": {
   "code": "orders = [                                   # extract\n    {\"order_id\": 101, \"amount\": 1200, \"status\": \"completed\"},\n    {\"order_id\": 102, \"amount\": None, \"status\": \"pending\"},\n    {\"order_id\": 103, \"amount\": 45,   \"status\": \"completed\"},\n]\n\ncompleted = [o for o in orders               # transform\n             if o[\"status\"] == \"completed\"]\n\nfor order in completed:                      # load\n    print(\"loaded:\", order)",
   "codeTitle": "etl.py",
   "example": "The three orders arrive raw, and order 102 is pending with its amount missing. During transform it is removed, so only orders 101 (1200) and 103 (45) are loaded into the destination table — anyone reading that table can sum the amounts and trust the answer, 1245.",
   "exercise": "Add a fourth order, 104, completed but with amount as the text '300'. Which ETL step should catch that, and what should it do — convert it, drop it, or flag it? Defend your choice in two sentences.",
   "explanation": "ETL is how data travels from where it is born to where it is useful, in three moves: extract reads it from the source exactly as it is, transform cleans and shapes it, and load writes the result somewhere it will be used. Extraction does not judge, transformation does the real work — dropping or flagging incomplete rows, fixing types, computing what is needed — and loading makes a promise that whatever lands in the destination can be trusted. Because cleaning happens before loading, the destination only ever holds clean data, which is the classic ETL choice; the next question is when the opposite order, ELT, wins. Every pipeline you will ever build is this shape with more steps.",
   "idea": "ETL moves data from where it is born to where it is useful: extract, transform, load.",
   "interviewA": "Name the source and extraction pattern, the transformations that mattered (cleaning, deduplication, type enforcement, business rules), and the load target with its guarantees. Seniors add the operational layer unprompted: scheduling, idempotency, data-quality checks and what happens when a run fails at 2 a.m.",
   "interviewQ": "Walk me through an ETL pipeline you have built.",
   "notice": [
    "Order 102 was pending, so it got removed during transform.",
    "Extract changes nothing; transform changes everything.",
    "Only orders 101 and 103 reach the destination."
   ],
   "picture": "A kitchen again, but for data. Ingredients arrive messy from the market — that is extraction. You wash, chop and season — transformation. You plate the dish where guests can eat it — loading. Nobody serves raw market bags at the table.",
   "teachBack": [
    "What happens in each of the three steps?",
    "Why was order 102 removed, and in which step?",
    "What promise does the load step make to whoever reads the destination?"
   ],
   "videoVisual": "The locked template video: VS Code types the ETL code slowly, the filter line highlights, then the black animation shows orders 101, 102, 103 flowing through three glowing stages; 102 fades out at transform, and 101 and 103 settle into the destination table."
  },
  "interview-1": {
   "code": "-- ELT: raw orders already loaded, clean inside\nCREATE TABLE clean_orders AS\nSELECT order_id, amount, status\nFROM raw_orders\nWHERE status = 'completed'   -- order 102 drops out here\n  AND amount IS NOT NULL;\n-- result: 101 (1200), 103 (45)",
   "codeTitle": "etl_vs_elt.sql",
   "diagram": {
    "caption": "Same orders, same cleaning — only the place where order 102 is removed changes.",
    "kind": "flow",
    "nodes": [
     "Extract orders",
     "ETL: clean first",
     "Load clean table",
     "ELT: load raw",
     "Clean inside"
    ],
    "title": "Clean first, or load first?"
   },
   "example": "Order 102, pending with a missing amount, shows the difference: in ETL it is removed during transform and never reaches the table, while in ELT all three orders land raw first and 102 is filtered out inside the warehouse — same clean result of 101 and 103, but the ELT raw copy means a mistake in the cleaning rule can always be fixed and rerun.",
   "exercise": "Take the three orders. Write two sentences: one describing the ETL journey of order 102, one describing its ELT journey. Then decide: if amount contained a customer's email by mistake, which approach would you choose, and why?",
   "explanation": "ETL and ELT use the same three verbs in a different order: ETL extracts, transforms, then loads, so only clean data ever lands in the destination, while ELT extracts, loads the raw data first, and transforms afterwards inside the warehouse or lakehouse, usually with SQL or dbt. ELT became the cloud default because storage got cheap and warehouses got powerful, so keeping the raw copy costs little and buys a lot — you can re-clean differently tomorrow without re-extracting from the source. ETL still wins when sensitive data must be masked before it lands anywhere, or a strict contract must be enforced at the door, so the senior answer is never that one is simply better: it is naming where cleaning should happen, given cost, privacy and how often the rules change.",
   "idea": "ETL cleans before loading; ELT loads raw first and cleans inside the warehouse.",
   "interviewA": "In ETL we transform before loading, so only clean data lands; in ELT we load raw first and transform inside the warehouse. Cloud ELT is the default now because storage is cheap, compute is elastic, and keeping raw data makes reprocessing and auditing easy. I still choose ETL-style transform-first when PII must be masked before landing or a strict contract must be enforced at the door.",
   "interviewQ": "ETL vs ELT — which do you use, and why?",
   "notice": [
    "Notice order 102: removed before loading in ETL, after loading in ELT.",
    "ELT keeps the raw copy — mistakes stay recoverable.",
    "Same three verbs. Only the order changes."
   ],
   "picture": "Washing vegetables at the market stall before bringing them home — that is ETL. Bringing the whole bag home and washing in your own kitchen — that is ELT. Same vegetables, same washing, different kitchen.",
   "teachBack": [
    "In one sentence each: what order do the steps run in ETL and in ELT?",
    "Why did cheap cloud storage make ELT popular?",
    "Give one case where you would still clean before loading."
   ],
   "videoVisual": "Black background. Orders 101, 102, 103 flow down two calm paths. On the left path 102 fades out before a glowing clean table; on the right all three land in a raw layer first and 102 fades inside. Both paths end with the same table: 101 and 103."
  },
  "system-design-1": {
   "code": "orders_per_day = 1_000_000\n\nper_second = orders_per_day / 86_400\nprint(round(per_second))        # about 12 orders/second\n\n# 12/second is small: an hourly batch is plenty.\n# Design for the real number, not the scary one.",
   "codeTitle": "scale_estimate.py",
   "diagram": {
    "caption": "Four steps, always in this order. Tools come third, not first.",
    "kind": "flow",
    "nodes": [
     "Requirements",
     "Scale estimate",
     "Design the flow",
     "Trade-offs"
    ],
    "title": "The calm answer shape"
   },
   "example": "Design a sales pipeline for one million orders a day and the number sounds huge, until you divide: it is only about 12 orders a second, so an hourly batch that cleans orders like 101 and 103 and drops pending ones like 102 is plenty. The trade-off you state out loud is freshness: the dashboard is up to an hour stale, in exchange for a design that is cheap, simple and easy to rerun.",
   "exercise": "Design, on paper, a daily sales report from orders 101, 102, 103. Write one line for each step: requirements, scale, design, trade-off. Then change one requirement — 'must be live within 5 seconds' — and note which boxes change.",
   "explanation": "A calm system design answer always moves in the same order — requirements, scale, design, trade-offs — and never jumps straight to tools. First ask who uses this, how fresh the data must be, and what breaks if it is late, because an hourly sales dashboard and a one-second fraud alert are completely different designs. Then put rough numbers on the scale, since honest arithmetic often shows the simple design is the right one, and only then draw the flow from source to serving, naming each box's job in one sentence. Finally, say what your design gives up and how it fails — what happens when a run dies at 2 a.m., how you notice, and how you rerun safely — because that honesty is the senior signal.",
   "idea": "Answer in order: requirements, scale, design, trade-offs — never jump straight to tools.",
   "interviewA": "I start with requirements: consumers, freshness, volume, and what correctness means. Then I estimate scale, sketch the flow — ingest to raw storage, transform with quality checks, serve from modelled tables — and walk the trade-offs: batch versus streaming, cost versus freshness, and how failures are detected and safely rerun with idempotent loads.",
   "interviewQ": "Design a sales pipeline. Where do you start?",
   "notice": [
    "Notice the questions come before the boxes.",
    "One million a day is only about 12 a second.",
    "Every choice gives something up — say what."
   ],
   "picture": "An architect never starts by choosing bricks. First: who lives here, how many rooms, what budget? Then the drawing. Then honest talk about what the drawing gives up. System design interviews reward the same order.",
   "teachBack": [
    "What are the four steps of a calm design answer, in order?",
    "Why estimate scale before choosing tools?",
    "Name one trade-off in an hourly batch design."
   ],
   "videoVisual": "A dark-glass whiteboard. Four glowing steps light up one by one: requirements, scale, design, trade-offs. Under 'scale', a counter spins from 1,000,000 a day down to about 12 a second, and the design boxes that follow stay calm and small."
  },
  "coding-tasks-1": {
   "code": "import pandas as pd\n\norders = pd.read_csv(\"orders_messy.csv\", dtype=str)\nprint(orders.isna().sum())          # look before touching\n\norders[\"amount\"] = (\n    orders[\"amount\"].str.replace(\",\", \"\", regex=False)\n)\norders[\"amount\"] = pd.to_numeric(orders[\"amount\"], errors=\"coerce\")\n\nclean = orders.dropna(subset=[\"amount\"])   # 102 excluded\nprint(len(orders), \"in ->\", len(clean), \"out\")",
   "codeTitle": "clean_messy_csv.py",
   "diagram": {
    "caption": "Every bad cell gets a rule: fix it, flag it, or drop the row — never guess silently.",
    "kind": "quality",
    "nodes": [
     "Messy CSV",
     "Check each rule",
     "Fix or flag",
     "Clean table"
    ],
    "title": "Messy in, trusted out"
   },
   "example": "In our file, order 101's amount arrives as the text '1,200', order 102 has no amount at all and is still pending, and the dates mix 2026-12-01 with 01/12/2026. The rules turn '1,200' into the number 1200, exclude 102 into a counted rejects list rather than vanishing it, and parse both date shapes into one true date — leaving a clean table of 101 and 103, with counts proving nothing else was lost.",
   "exercise": "Create a tiny CSV with orders 101, 102, 103 plus one duplicate 101 and one amount written as '45.00 EUR'. Write your cleaning rules in plain words first, then code them. Which rows survive, and what does your rejects list say?",
   "explanation": "Cleaning a messy CSV means deciding, rule by rule and in advance, what every bad value becomes — fix it, flag it, or drop the row, but never guess silently. Start by looking before touching: print the first rows, count missing values per column, and list the distinct statuses, because the file is hiding problems like missing amounts, mixed date formats and numbers stored as text. Then apply explicit rules for types, missing values and formats, quarantining rejects into a report the business can inspect instead of deleting them quietly. Finish with proof — rows in versus rows out, and key totals before and after — because cleaning without proof is just hoping.",
   "idea": "Cleaning a messy CSV means deciding, rule by rule, what each bad value becomes.",
   "interviewA": "I profile first: schema, missing values, distinct values, duplicates. Then I apply explicit rules — enforce types, standardise formats, handle nulls and duplicates by a stated policy — and quarantine rejects instead of dropping them silently. Finally I reconcile: rows in versus out and key totals, so the cleaning is provable.",
   "interviewQ": "A CSV arrives messy. Walk me through how you clean it.",
   "notice": [
    "Notice '1,200' is text until a rule makes it a number.",
    "Order 102 is excluded and counted — not silently deleted.",
    "Counts in versus out prove nothing vanished."
   ],
   "picture": "A market bag tipped onto the counter: good vegetables, one bruised, one mystery item with no label. Cleaning is sorting with rules — keep, trim, or throw — decided before you start cooking, not improvised per item.",
   "teachBack": [
    "What do you check before changing anything?",
    "Why flag rejects instead of deleting them quietly?",
    "How do you prove the clean table lost nothing it should keep?"
   ],
   "videoVisual": "A messy glowing CSV grid: '1,200' as text, an empty amount cell for 102, two date shapes. Rule by rule the cells straighten — commas dissolve, dates align, 102 slides into a small rejects tray — leaving a clean dark-glass table with 101 and 103."
  },
  "dsa-2": {
   "code": "order_ids = [101, 102, 103, 101]\n\n# O(n^2): compare every pair\nfor i in range(len(order_ids)):\n    for j in range(i + 1, len(order_ids)):\n        if order_ids[i] == order_ids[j]:\n            print(\"duplicate\", order_ids[i])\n\n# O(n): remember what you have seen\nseen = set()\nfor oid in order_ids:\n    if oid in seen:\n        print(\"duplicate\", oid)\n    seen.add(oid)",
   "codeTitle": "big_o.py",
   "diagram": {
    "caption": "Same machine, bigger input: the curve, not the stopwatch, decides.",
    "kind": "growth",
    "nodes": [
     "Input grows",
     "Work grows",
     "Curve decides"
    ],
    "title": "How work grows"
   },
   "example": "Checking order ids [101, 102, 103, 101] for duplicates by comparing every pair is O(n²): double the orders and the pairs quadruple, which quietly kills pipelines at scale. Remembering each id in a hash set instead makes 'have I seen 101 before?' an instant look-up, so one pass catches the repeated 101 — the same problem on a flatter O(n) curve, paid for with a little memory.",
   "exercise": "For input sizes 10, 100 and 1000, compute n and n² side by side. At which size does the pair-checking version stop being acceptable on your laptop? Write the sentence you would say in an interview.",
   "explanation": "Big O describes how the work grows when the input grows, not how fast one particular run happens to be: it ignores constants, small inputs and hardware, and asks a single question — if the input doubles, what happens to the work? The answer is a shape, from O(1) flat and O(log n) gentle, through O(n) straight, to O(n²) steep, and those curves only separate once the input gets large, which is exactly when production and interviews test you. The container you choose can change the curve entirely, and memory counts too, so the complete answer names both time and space and the trade between them.",
   "idea": "Big O describes how the work grows when the input grows — not how fast one run is.",
   "interviewA": "Big O describes how time or memory grows as input grows, in the worst case, ignoring constants and hardware. Timing one run tells you about that machine and that input size; Big O tells you whether the solution survives ten times the data, which is what production and interviews actually test.",
   "interviewQ": "What is Big O, and why not just time the code?",
   "notice": [
    "Notice the curves separate only when the input grows.",
    "Double the input: O(n) doubles, O(n²) quadruples.",
    "A hash set flattens the duplicate check to one pass."
   ],
   "picture": "Two ways to find a name in a phone book: read every page from the start, or open the middle and halve each time. With ten names both feel instant. With ten million, one takes all day and the other takes seconds. Big O names that difference.",
   "teachBack": [
    "If the input doubles, what happens to O(n) and O(n²) work?",
    "Why does a hash set make duplicate-checking faster?",
    "What does the hash set cost you in return?"
   ],
   "videoVisual": "Black background. Three glowing curves grow from one point as a counter of orders climbs: flat, straight, and steep. The steep O(n²) curve flares amber and exits the frame while the O(n) line stays calm; order 101 appears twice and is caught by a glowing set."
  },
  "system-design-2": {
   "code": "orders_per_day = 1_000_000\nseconds_per_day = 86_400\nwrites_per_second = orders_per_day / seconds_per_day\npeak_writes = writes_per_second * 5\nreads_per_second = writes_per_second * 10\norder_kb = 1\nstorage_gb_per_year = orders_per_day * order_kb * 365 / 1_000_000\nprint(f\"Average writes: {writes_per_second:.1f}/second\")\nprint(f\"Peak writes: {peak_writes:.0f}/second\")\nprint(f\"Average reads: {reads_per_second:.0f}/second\")\nprint(f\"Storage: {storage_gb_per_year:.0f} GB/year\")",
   "codeTitle": "scale_estimation.py",
   "commonMistakes": [
    {
     "fix": "Convert it first: about 12 writes a second on average. Then discuss peak, reads, storage, and failure needs before choosing components.",
     "mistake": "People quote one million orders a day and immediately propose a large distributed system."
    },
    {
     "fix": "Apply and state a peak factor, such as three to five times. For this example, plan around roughly 36 to 60 writes a second at peak.",
     "mistake": "People design only for the average rate."
    },
    {
     "fix": "Estimate each separately with clear assumptions. Ten reads per order turn about 12 writes a second into about 116 reads a second.",
     "mistake": "People count writes but forget reads, copies, indexes, backups, and retention."
    },
    {
     "fix": "Use measurable targets such as p95 latency under 200 milliseconds and 99.9 percent availability. Then discuss what those targets cost during failures.",
     "mistake": "People say the system must be fast and highly available without giving numbers."
    }
   ],
   "deepDive": [
    {
     "body": "Functional requirements describe visible actions, such as creating order 101 for 1200, showing order 103 as completed, or keeping order 102 pending while its amount is missing. Non-functional requirements describe how well those actions must work, including speed, availability, durability, security, and cost. A design that stores orders correctly but loses them during a failure has missed a central requirement, even though the screens looked right.\n\nUseful clarifying questions ask who uses the system, which actions matter most, how long data must be kept, and what must never happen. They also ask whether a slightly stale status is acceptable or whether every reader must see the latest update at once. Clear answers stop you building a large distributed system for a problem that one well-run database could handle calmly.",
     "diagram": {
      "caption": "Functional actions sit inside limits for speed, safety, and cost.",
      "kind": "layers",
      "nodes": [
       "Create order 101",
       "Read order 103",
       "Keep 102 pending",
       "Fast, safe, available"
      ],
      "title": "Actions And Quality Limits"
     },
     "heading": "Ask What System Must Do"
    },
    {
     "body": "Scale estimation turns a daily total into a rate that machines must handle. One million orders a day divided by 86,400 seconds is about 11.6 orders a second, so say about 12 a second on camera. That small average is the point, because it tells you this write load alone does not justify exotic infrastructure.\n\nAverages hide busy periods, so apply a peak factor based on the product, perhaps three to five times for a sale or morning rush. Twelve a second then becomes roughly 36 to 60 a second at peak. State the assumption aloud, round generously, and keep the arithmetic simple enough that a viewer can check it without a calculator.",
     "diagram": {
      "caption": "A calm average can still hide a busy peak.",
      "kind": "growth",
      "nodes": [
       "12 orders/second",
       "Morning rush begins",
       "Peak 60/second",
       "Design for peak"
      ],
      "title": "Average Versus Peak Load"
     },
     "heading": "Turn Daily Volume Into Rates"
    },
    {
     "body": "Storage starts with the size of one record and how long you keep it. If an order with its items and indexes takes about one kilobyte, then one million orders create about one gigabyte a day and about 365 gigabytes a year. Three copies for safety raise that to roughly 1.1 terabytes a year, before backups and logs.\n\nBandwidth uses the same record size with the rate. Twelve writes a second at one kilobyte each is only about 12 kilobytes a second coming in, which is tiny. Large files, images, or click events can change that picture quickly, so always name which data is large and which data is merely frequent.",
     "diagram": {
      "caption": "One small order becomes hundreds of gigabytes over a year.",
      "kind": "table",
      "nodes": [
       "Order: 1 KB",
       "1M orders daily",
       "1 GB daily",
       "365 GB yearly",
       "1.1 TB copied"
      ],
      "title": "Storage Grows Every Day"
     },
     "heading": "Estimate Storage And Bandwidth"
    },
    {
     "body": "Writes are only half the load, because customers, support staff, and downstream jobs may read each order many times. If every order is read ten times, one million writes become ten million reads a day, or about 116 reads a second on average. That ratio matters more than the raw total when you choose indexes, replicas, or a cache.\n\nClicks often reverse the pattern, arriving in huge numbers while each individual click matters less than order 101 or order 103. You might keep every completed order for years, yet sample or summarise clicks after a short period. Separating valuable, durable records from high-volume events prevents one workload from forcing an expensive design on the other.",
     "diagram": {
      "caption": "Ten reads per order make reading the larger workload.",
      "kind": "flow",
      "nodes": [
       "12 writes/second",
       "Ten reads each",
       "116 reads/second",
       "Cache hot orders"
      ],
      "title": "Reads Outnumber Writes"
     },
     "heading": "Separate Reads From Writes"
    },
    {
     "body": "Latency needs a percentile and a target, not a vague promise to be fast. Saying p95 under 200 milliseconds means 95 of 100 requests finish within that time, while the slowest five may take longer. Availability also needs a number, since 99.9 percent allows roughly nine hours of downtime a year, whereas 99.99 percent allows about 53 minutes.\n\nConsistency asks whether readers can tolerate a brief delay before seeing the latest status of pending order 102. Payment and stock decisions usually need fresher, stronger guarantees than a recommendation panel. Each tighter promise costs money, complexity, or availability during failures, so requirements should be strict only where the business truly needs them.",
     "diagram": {
      "caption": "Latency, availability, and consistency each need a measurable target.",
      "kind": "quality",
      "nodes": [
       "p95 under 200ms",
       "99.9% available",
       "Fresh or stale?",
       "Choose deliberate trade-off"
      ],
      "title": "Promises Need Numbers"
     },
     "heading": "Name Latency Availability Consistency"
    }
   ],
   "diagram": {
    "caption": "Daily totals become small average rates, but peak and read load still shape the design.",
    "kind": "flow",
    "nodes": [
     "1M orders daily",
     "12 writes/second",
     "Peak 60/second",
     "116 reads/second"
    ],
    "title": "Daily Totals, Real Rates"
   },
   "example": "Suppose completed order 101 for 1200, pending order 102 with its amount missing, and completed order 103 for 45 are three of one million orders created today. Dividing one million by 86,400 seconds gives about 12 new orders a second, and a five-times peak gives about 60 a second. If each order is read ten times, reads rise to about 116 a second, so reading needs more attention than writing.",
   "exercise": "In ten minutes, estimate a shop receiving 500,000 clicks and 20,000 orders a day, assuming each order is read eight times. Write the average and five-times peak rates, then state one requirement that could change your design.",
   "explanation": "Requirements and scale estimation mean agreeing what a system must do and how much work it must handle before choosing technology. Functional requirements name actions such as creating and reading orders, while non-functional requirements set limits for speed, availability, durability, and cost. You then turn totals such as one million orders a day into rates, storage, and bandwidth using simple rounded arithmetic. Peak load, read volume, and retention often matter more than the daily headline number. Good estimates prevent both underbuilding a system that fails under pressure and overbuilding one that is costly and hard to run.",
   "idea": "Agree what to build, then turn daily totals into rates, storage, and limits.",
   "interviewA": "I would clarify the main actions, retention, latency, availability, and consistency needs before choosing components. One million orders a day is about 12 writes a second on average, or roughly 60 a second with a five-times peak. At one kilobyte an order, storage is about one gigabyte a day before copies, backups, and logs. If each order is read ten times, reads reach about 116 a second, so I would focus on read paths and failure behaviour rather than assuming writes need a huge distributed system.",
   "interviewQ": "How would you estimate scale for a system handling one million orders a day?",
   "interviewQuestions": [
    {
     "answer": "I would clarify the main actions, retention, latency, availability, and consistency needs before choosing components. One million orders a day is about 12 writes a second on average, or roughly 60 a second with a five-times peak. At one kilobyte an order, storage is about one gigabyte a day before copies, backups, and logs. If each order is read ten times, reads reach about 116 a second, so I would focus on read paths and failure behaviour rather than assuming writes need a huge distributed system.",
     "followUp": "What would change if most orders arrived within one hour?",
     "question": "How would you estimate scale for a system handling one million orders a day?"
    },
    {
     "answer": "Functional requirements say what users can do, such as create completed order 101 for 1200 or view pending order 102. Non-functional requirements say how well it must work, including p95 latency, availability, durability, security, and cost. Both matter because a correct order screen is not enough if data is lost or the service fails at peak. I would confirm both before discussing databases or queues.",
     "followUp": "Which non-functional requirement would you relax first under a tight budget?",
     "question": "What is the difference between functional and non-functional requirements?"
    },
    {
     "answer": "I would compare average load with minute-by-minute peak load, because a morning surge may be far above 12 a second. I would also measure reads, p95 and p99 latency, database locks, connection pools, and slow queries rather than looking only at writes. A hot customer, retry storm, or scheduled job can create pressure that the daily total hides. The fix might be caching, an index, backpressure, or added capacity, depending on where requests queue.",
     "followUp": "Which metric would tell you whether the bottleneck is the database or the application?",
     "question": "A system averages only 12 orders a second, yet customers see timeouts every morning. How would you investigate?"
    },
    {
     "answer": "Clicks would average about 1,157 events a second, far above the roughly 12 order writes a second. At 200 bytes a click, they would add about 20 gigabytes a day before copies and indexes. I would ask how long raw clicks must be kept and whether sampling or summarising them is acceptable. Orders would still need stronger durability and consistency, even though clicks dominate volume.",
     "followUp": "When would you keep every raw click instead of summarising early?",
     "question": "How would your estimate change if the same product also received 100 million clicks a day?"
    },
    {
     "answer": "It may be acceptable for a customer timeline if seeing order 102 as pending for a few seconds causes no harm. It is risky for payment, stock reservation, or fraud checks, where stale data can cause duplicate charges or overselling. I would set consistency by use case rather than applying the strongest setting everywhere. That keeps the design simpler where delay is harmless and safer where correctness matters most.",
     "followUp": "How would you explain that delay to a customer without causing confusion?",
     "question": "When is eventual consistency acceptable for order status, and when is it risky?"
    },
    {
     "answer": "State the record size and peak factor as inputs so the assumptions stay visible. Divide daily orders by 86,400 for the average rate, then multiply by the peak factor. For one million orders, one kilobyte each, and a peak factor of five, the result is about 12 writes a second, 60 at peak, and 365 gigabytes a year.\n\n```python\ndef estimate(orders_per_day, order_kb=1, peak_factor=5):\n    average = orders_per_day / 86_400\n    peak = average * peak_factor\n    storage_gb = orders_per_day * order_kb * 365 / 1_000_000\n    return average, peak, storage_gb\n```",
     "followUp": "How would you extend it to include reads and three copies of the data?",
     "question": "Write a small Python function that estimates average writes, peak writes, and yearly storage for a given number of orders a day."
    }
   ],
   "notice": [
    "Notice one million becomes about twelve each second.",
    "Notice peak reaches roughly sixty each second.",
    "Notice reads exceed writes in this example."
   ],
   "picture": "Picture a café planning for 1,000 coffees a day but needing enough staff for the morning rush. The daily total matters less than how many people arrive at once and how long each drink takes.",
   "practiceQuestions": [
    {
     "hint": "Separate what the user does from how well it must work.",
     "modelAnswer": "A functional requirement is that the user can view order 103 and see amount 45 with completed status. A non-functional requirement is that 95 percent of those views finish within 200 milliseconds and the order remains available after a server failure.",
     "question": "In your own words, give one functional and one non-functional requirement for viewing completed order 103 for 45."
    },
    {
     "hint": "There are 86,400 seconds in a day, and the second line applies a peak factor.",
     "modelAnswer": "It prints 10.0 and then 50.0. That means about 10 orders a second on average and about 50 a second at a five-times peak.",
     "question": "What does this Python print?\n\norders = 864_000\nprint(orders / 86_400)\nprint(orders / 86_400 * 5)"
    },
    {
     "hint": "Convert orders a day to writes a second, then multiply by six.",
     "modelAnswer": "```python\nwrites_per_second = 2_000_000 / 86_400\nreads_per_second = writes_per_second * 6\nprint(f\"{reads_per_second:.0f}\")  # about 139\n```\nThe average is about 23 writes a second and about 139 reads a second.",
     "question": "Write Python to estimate average reads a second for 2 million orders a day if each order is read six times."
    },
    {
     "hint": "Ask yourself how many seconds are in an hour and in a day.",
     "modelAnswer": "Dividing by 3,600 gives about 278 orders an hour, not orders a second. Dividing 1,000,000 by 86,400 seconds in a day gives about 11.6, or roughly 12 writes a second.",
     "question": "Spot the bug: a candidate calculates 1_000_000 / 3_600 and calls the result writes per second. What is wrong, and what is the correct rate?"
    },
    {
     "hint": "Multiply the average write rate separately by eight and by twenty.",
     "modelAnswer": "Peak writes are roughly 96 a second, and average reads are roughly 240 a second. Reading and peak capacity need attention through measures such as suitable indexes, caching, or replicas, and peak reads could approach 1,920 a second if the same peak factor applies.",
     "question": "A sale makes peak traffic eight times the average, while reads are twenty times writes. If average writes are 12 a second, what peak write and average read rates should you discuss, and what design concern follows?"
    },
    {
     "hint": "Each extra nine cuts the allowed downtime by about ten times.",
     "modelAnswer": "99.9 percent allows more downtime, roughly 8.8 hours a year. 99.99 percent allows only about 53 minutes a year, so it is a much stricter and usually more expensive promise.",
     "question": "Which allows more downtime in a year, 99.9 percent or 99.99 percent availability, and roughly how much does each allow?"
    }
   ],
   "teachBack": [
    "Why does one million orders a day mean only about 12 orders a second?",
    "How do peak traffic and reads change that first estimate?",
    "Which numbers would you state for latency, availability, storage, and consistency before choosing technology?"
   ],
   "videoVisual": "On a black dark-glass surface, a glowing counter showing 1,000,000 orders a day divides by 86,400 and settles into a calm pulse of about 12 order cards a second, including 101, 102, and 103. The pulse brightens and quickens to about 60 a second for peak load, then each card sends out ten softer read ripples while a storage bar grows from 1 GB a day to 365 GB a year. The voice points out that the average is small, but peak load, reads, and retention shape the design. No labels at the top, no dock, and no falling stars."
  },
  "kafka-1": {
   "code": "events = [\n    {\"order_id\": 101, \"amount\": 1200, \"status\": \"completed\"},\n    {\"order_id\": 102, \"amount\": None, \"status\": \"pending\"},\n    {\"order_id\": 103, \"amount\": 45, \"status\": \"completed\"},\n]\norders_table = {}\nfor event in events:\n    orders_table[event[\"order_id\"]] = dict(event)\nprint(orders_table[102])\n# Later events replace the current row for the same order.",
   "codeTitle": "events_vs_tables.py",
   "commonMistakes": [
    {
     "fix": "A topic is an append-only log of events, while a table is current state. A compacted topic or materialised view bridges the two.",
     "mistake": "Saying a Kafka topic is just a table because both contain records."
    },
    {
     "fix": "Append a correction event instead, so both the original fact and the correction remain auditable.",
     "mistake": "Editing or deleting an old event when its information turns out to be wrong."
    },
    {
     "fix": "Keep the amount as NULL, flag the order as pending, and report completed revenue as 1245 from orders 101 and 103.",
     "mistake": "Treating order 102 and its missing amount as zero when calculating revenue."
    },
    {
     "fix": "The stream is unbounded, so use a window, a materialised view or a continuously updated result.",
     "mistake": "Expecting a query over an event stream to finish like a query over a table."
    }
   ],
   "deepDive": [
    {
     "body": "An event says that something happened, and it should not be edited after it is recorded. Order 101 completed for 1200 is one fact, order 102 arrived as pending with a missing amount is another, and order 103 completed for 45 is a third. Each event normally carries a key, such as order_id, a type, an event timestamp and a small payload describing the change.\n\nThe stream has no natural end because another order can always arrive. That makes events excellent for history, audit and replay, but awkward for a simple question about the present. A correction is also a new event, so the original fact and the later correction both remain visible.",
     "diagram": {
      "caption": "Each order arrives as a separate fact, and more can always follow.",
      "kind": "stream",
      "nodes": [
       "Order 101 completed",
       "Order 102 pending",
       "Order 103 completed",
       "Next event arrives"
      ],
      "title": "One Event At A Time"
     },
     "heading": "Facts Arrive Over Time"
    },
    {
     "body": "A table answers what is true now by keeping a bounded set of rows that can be scanned or queried. In an orders table, order 101 has one completed row for 1200, order 102 has one pending row with a missing amount, and order 103 has one completed row for 45. The key, order_id, identifies which row each new fact belongs to.\n\nWhen order 102 changes, its row is updated rather than another current row being added. This makes present-state questions simple, such as listing pending orders, but the table alone no longer shows that order 102 was pending before. A warehouse table can also store one row per event, so the distinction is the meaning of each row, not the storage format.",
     "diagram": {
      "caption": "The table keeps the current row for orders 101, 102 and 103.",
      "kind": "table",
      "nodes": [
       "Order 101 row",
       "Order 102 row",
       "Order 103 row",
       "Query current state"
      ],
      "title": "Latest Row Per Order"
     },
     "heading": "Tables Show Current State"
    },
    {
     "body": "A stream can be turned into a table by applying events in order and keeping the latest state for each key. Applying orders 101, 102 and 103 creates three rows, and applying a later event for order 102 would replace only that row. This process is called materialisation, and the resulting table is a materialised view of the stream.\n\nThe relationship also works in reverse because every insert, update or delete in a table can be emitted as a changelog event. In Kafka, a compacted topic can keep the latest value for each key, which makes it behave much like a table while remaining a stream. This duality is why streaming systems can rebuild state by replaying retained events.",
     "diagram": {
      "caption": "Applying events by order_id materialises the current orders table.",
      "kind": "flow",
      "nodes": [
       "Append-only events",
       "Apply by order_id",
       "Materialised orders table",
       "Changelog events"
      ],
      "title": "Stream Builds The Table"
     },
     "heading": "Stream And Table Duality"
    },
    {
     "body": "Use a table when the question is about current state, such as which orders are pending now. The answer is order 102, and its missing amount warns you not to treat it as zero. Use the stream when the question is about sequence or history, such as whether order 102 was ever pending or when order 101 completed.\n\nAggregates sit between the two views because completed revenue so far is 1245 from orders 101 and 103. A stream processor maintains that total as state and updates it when relevant events arrive. A table can store the latest total for fast reading, but the events explain how the total was reached.",
     "diagram": {
      "caption": "Current questions suit tables, while history questions suit event replay.",
      "kind": "flow",
      "nodes": [
       "Current state question",
       "Query orders table",
       "History question",
       "Replay event stream"
      ],
      "title": "Match View To Question"
     },
     "heading": "Choosing Stream Or Table"
    },
    {
     "body": "An endless stream cannot keep every event forever unless retention, storage cost and replay time are planned. Kafka topics therefore use time or size retention, while compaction keeps the latest value for each key for table-like topics. Ordering also matters, because applying an older order 102 event after a newer one could restore the wrong status.\n\nDuplicates and late events create further risk because the same completed event for order 103 might be delivered twice. Stable keys, event identifiers and idempotent updates help the materialised table reach the same result after retries. The design goal is not to choose one view forever, but to keep each view honest about time and completeness.",
     "diagram": {
      "caption": "Events for order 102 should be applied in their original order.",
      "kind": "partition",
      "nodes": [
       "Order 102 event",
       "Same key partition",
       "Applied in order",
       "Latest row kept"
      ],
      "title": "Same Key Stays Ordered"
     },
     "heading": "Production Trade-Offs And Failures"
    }
   ],
   "diagram": {
    "caption": "Orders arrive as events and settle into one current row each.",
    "kind": "stream",
    "nodes": [
     "Order 101 placed",
     "Order 102 pending",
     "Order 103 placed",
     "Current orders table"
    ],
    "title": "Events Become Current Table"
   },
   "example": "Order 101 arrives as a completed event for 1200, then order 102 arrives as pending with a missing amount, then order 103 arrives as completed for 45. The stream keeps all three arrivals in order, while the orders table holds three current rows that can be queried immediately. If order 102 later changes, a new event is appended and its table row changes, but the earlier pending event remains in history.",
   "exercise": "Append a duplicate completed event for order 103 and rebuild the table, then print both lengths. Write one sentence explaining why the stream grew while the table still has three rows.",
   "explanation": "An event is an immutable fact that something happened at a particular time, such as order 101 being completed for 1200. A table is a snapshot of current state, with one row describing what is known about order 101 now. Events keep arriving in an unbounded stream, so a table is usually built by applying those events in order and keeping the latest result. The stream preserves history and lets you rebuild state, while the table makes current questions fast and simple to answer. Choosing between them is therefore a choice between remembering every change and keeping only the latest view.",
   "idea": "An event records what happened; a table shows what is true now.",
   "interviewA": "An event stream is an append-only sequence of facts, such as order 101 completing for 1200 and order 102 arriving as pending. A table is the current state obtained by applying those events, usually with one latest row per key such as order_id. They are two views of the same information, because a stream can be materialised into a table and changes to a table can be emitted as a stream. I would keep events when history, replay or audit matters, and query a table when the question asks what is true now.",
   "interviewQ": "What is the difference between an event stream and a table, and how are they related?",
   "interviewQuestions": [
    {
     "answer": "An event stream is an append-only sequence of facts, such as order 101 completing for 1200 and order 102 arriving as pending. A table is the current state obtained by applying those events, usually with one latest row per key such as order_id. They are two views of the same information, because a stream can be materialised into a table and changes to a table can be emitted as a stream. I would keep events when history, replay or audit matters, and query a table when the question asks what is true now.",
     "followUp": "How would you rebuild the table after losing it?",
     "question": "What is the difference between an event stream and a table, and how are they related?"
    },
    {
     "answer": "A table is bounded because it represents state at a chosen moment, even if that state keeps changing. An event stream is unbounded because new facts can arrive indefinitely and there is no final record to wait for. Querying a table can therefore finish over its current rows, while querying a stream needs a window, a materialised view or a continuously updated result. Orders 101, 102 and 103 form a complete table for now, but they do not close the order stream.",
     "followUp": "What would a window change about that stream query?",
     "question": "Why is a table bounded while an event stream is unbounded?"
    },
    {
     "answer": "I would check whether events for order 102 are keyed by order_id so they stay ordered within a partition. I would compare event timestamps or version numbers to see whether an older pending event was applied after the newer update. I would also inspect retries and replays, because a consumer may have reprocessed an earlier offset. The fix is to apply updates idempotently and ignore stale versions for the same key.",
     "followUp": "Why does Kafka ordering not solve this across different keys?",
     "question": "A dashboard shows order 102 as pending again after a newer update for order 102 had already been applied. What would you check?"
    },
    {
     "answer": "I would compact a topic when consumers mainly need the latest value per key, such as the current row for each order or customer. Compaction supports rebuilding current state without replaying every historical change, although older values may remain until compaction runs. I would retain the full history when audit, sequence analysis or replay with new logic matters. If both needs are strong, I would keep an event topic for history and a compacted topic or materialised table for current state.",
     "followUp": "What does a tombstone record do in a compacted topic?",
     "question": "When would you compact a Kafka topic, and when would you retain the full event history?"
    },
    {
     "answer": "I would store one row per order_id, so a later event replaces the earlier row for that order. I would then filter the materialised rows by status rather than scanning every historical event. This keeps order 102 visible as pending while orders 101 and 103 remain completed.\n\n```python\norders_table = {}\nfor event in events:\n    orders_table[event[\"order_id\"]] = dict(event)\npending = [row for row in orders_table.values() if row[\"status\"] == \"pending\"]\nprint(pending)\n```",
     "followUp": "How would you make that update safe under duplicate delivery?",
     "question": "Given events for order 101 completed at 1200, order 102 pending with amount None, and order 103 completed at 45, write Python that builds the current table and prints pending orders."
    },
    {
     "answer": "I would treat plan changes as events and materialise them into a customer table keyed by customer_id, giving one current plan per customer. I would keep clicks as an append-only event stream because their sequence and timing are the useful information. A stream processor could join each click to the current customer table to enrich it with the plan at processing time. Retention and privacy rules may differ, so clicks and profile state should not automatically share the same lifetime.",
     "followUp": "What happens when a profile update arrives after clicks that needed it?",
     "question": "A product team wants a customer's current plan and their click history. How would you model both?"
    }
   ],
   "notice": [
    "Notice order 102 stays pending with missing amount.",
    "Notice events arrive one by one, without an end.",
    "Notice the table keeps one row per order.",
    "Notice completed orders 101 and 103 remain separate events."
   ],
   "picture": "Think of a bank statement feed and your current balance. Each payment is an event, while the balance is the table-like result after applying them.",
   "practiceQuestions": [
    {
     "hint": "Use what happened versus what is true now.",
     "modelAnswer": "The pending arrival of order 102 is an event, meaning a fact recorded at a point in time. The orders table holds the current row for order 102, showing pending status and a missing amount. A later change would be appended as a new event and would update that table row, while the original pending event would remain in the stream.",
     "question": "Explain events versus tables in your own words, using order 102 as pending with a missing amount."
    },
    {
     "hint": "Count appended arrivals separately from distinct keys.",
     "modelAnswer": "The output is 4 3. The stream contains four arrivals because order 103 appears twice, but the table is keyed by order_id, so orders 101, 102 and 103 produce only three current rows.",
     "question": "Predict the output:\n```python\nevents = [101, 102, 103, 103]\norders_table = {order_id: order_id for order_id in events}\nprint(len(events), len(orders_table))\n```"
    },
    {
     "hint": "Filter on both status and a present amount.",
     "modelAnswer": "```python\nrevenue = sum(\n    event[\"amount\"]\n    for event in events\n    if event[\"status\"] == \"completed\" and event[\"amount\"] is not None\n)\nprint(revenue)  # 1245\n```\nOnly orders 101 and 103 contribute, so completed revenue is 1245 and pending order 102 is excluded rather than treated as zero.",
     "question": "Write Python that calculates completed revenue from events for order 101 at 1200 completed, order 102 with amount None pending, and order 103 at 45 completed."
    },
    {
     "hint": "Compare how many distinct statuses there are with how many orders there are.",
     "modelAnswer": "Keying by status creates only completed and pending entries, so order 103 overwrites order 101 under the completed key. The table should be keyed by the identity of the row: orders_table[event[\"order_id\"]] = event. That keeps one current row for each of orders 101, 102 and 103.",
     "question": "Spot the bug: orders_table[event[\"status\"]] = event is used to build the current table from orders 101, 102 and 103. What goes wrong, and what is the fix?"
    },
    {
     "hint": "Ask whether each question is about current state or history.",
     "modelAnswer": "The current plan belongs in a materialised customer table with one row per customer, because the dashboard asks what is true now. Clicks belong in an append-only event stream, because analysis needs their sequence, timing and full history. Plan-change events can feed the table, and clicks can be enriched by joining them to that table.",
     "question": "A team needs each customer's current plan for a dashboard and every click for later analysis. Which view should hold each kind of data, and why?"
    },
    {
     "hint": "Separate counting arrivals from summing current completed rows.",
     "modelAnswer": "Naively summing the completed events gives 1200 + 45 + 45 = 1290. Completed revenue should be 1245, because the duplicate delivery is the same order 103 event rather than a new order. Protect against it with stable event identifiers, deduplication, or idempotent materialisation keyed by order_id before aggregating current rows.",
     "question": "The completed event for order 103 at 45 is delivered twice, alongside order 101 completed at 1200 and order 102 pending with a missing amount. What revenue does naively summing events give, what should completed revenue be, and how do you protect against this?"
    }
   ],
   "teachBack": [
    "How would you explain events versus tables using orders 101, 102 and 103?",
    "How can a stream become a table, and how can a table become a stream?",
    "When would you query current state, and when would you replay history?"
   ],
   "videoVisual": "On a black dark-glass background, three glowing order cards travel one by one along a horizontal stream, with order 102 pulsing amber because its amount is missing. Each card settles into a translucent table grid on the right, leaving one current row per order while faint copies continue moving in the stream behind it. The voice points out that the stream remembers arrivals, while the glowing table shows only what is true now."
  },
  "airflow-1": {
   "code": "from datetime import datetime\nfrom airflow import DAG\nfrom airflow.operators.python import PythonOperator\n\ndef extract(): print(\"orders 101, 102, 103\")\ndef clean(): print(\"keep completed: 101, 103\")\ndef load(): print(\"revenue = 1200 + 45 = 1245\")\n\nwith DAG(\"orders_daily\", start_date=datetime(2026, 1, 1), schedule=\"@daily\", catchup=False) as dag:\n    extract_task = PythonOperator(task_id=\"extract\", python_callable=extract)\n    clean_task = PythonOperator(task_id=\"clean\", python_callable=clean, retries=2)\n    load_task = PythonOperator(task_id=\"load\", python_callable=load)\n    extract_task >> clean_task >> load_task",
   "codeTitle": "orders_orchestration.py",
   "commonMistakes": [
    {
     "fix": "State the dependency directly, so cleaning starts only after the extract succeeds, however long that takes.",
     "mistake": "Treating a time gap between cron jobs as a real dependency."
    },
    {
     "fix": "Keep cron for a single low-risk job with no downstream users, and orchestrate when coordination and failure cost grow.",
     "mistake": "Putting every tiny independent script into Airflow because cron feels old-fashioned."
    },
    {
     "fix": "Make the task idempotent, for example by replacing one date partition, so a retry cannot double-count revenue 1245.",
     "mistake": "Adding retries to a load that appends rows every time it runs."
    },
    {
     "fix": "Add explicit quality checks for status and missing amounts, because orchestration controls execution, not correctness.",
     "mistake": "Assuming the orchestrator will fix bad data such as the missing amount on order 102."
    }
   ],
   "deepDive": [
    {
     "body": "Cron is a clock on one machine. At 02:00 it starts a command, and then its job is done. It does not know what the command reads, what it writes, or whether yesterday's run finished. For one small script that copies orders 101 and 103 into a report, that simple promise can be perfectly fine.\n\nTrouble begins when the clock becomes the whole plan. A 02:00 extract, a 02:30 clean and a 03:00 load look ordered on paper, yet each job only trusts that time has passed. If the extract is slow, the clean step may read half a file and quietly miss order 103, while every cron entry still looks correct.",
     "diagram": {
      "caption": "Each job trusts the time, even when the extract is still running.",
      "kind": "flow",
      "nodes": [
       "02:00 extract",
       "02:30 clean",
       "03:00 load",
       "Slow extract ignored"
      ],
      "title": "Clock Only Plan"
     },
     "heading": "What Cron Actually Does"
    },
    {
     "body": "Orchestration starts from dependencies, not from times. It says the load may run only after the clean step succeeds, and the clean step may run only after the extract succeeds. That chain is drawn as a graph, so a reader can see why revenue waits for valid orders and why order 102, still pending with a missing amount, must not be counted yet.\n\nThis also allows safe parallel work. Customers and clicks can load side by side because neither depends on the other, while the final join waits for both. With cron, people often add generous gaps between jobs, which wastes time on quiet days and still fails on the one busy day that matters.",
     "diagram": {
      "caption": "Customers and clicks run in parallel, and the join waits for both.",
      "kind": "join",
      "nodes": [
       "Load customers",
       "Load clicks",
       "Join both sources",
       "Publish revenue"
      ],
      "title": "Dependencies Drawn Clearly"
     },
     "heading": "Dependencies Cron Cannot See"
    },
    {
     "body": "In production, failure is normal rather than rare. A network drops, a source table arrives late, or order 102 gains an amount after an earlier attempt. An orchestrator records each task state, retries a failed task a set number of times, and can alert a person only when those retries are exhausted.\n\nCron usually leaves this to shell scripts and scattered log files. Someone must notice the failure, work out which downstream jobs already ran on bad data, and restart the right piece by hand. The cost is not only delay, but doubt about whether the published revenue of 1245 from orders 101 and 103 can be trusted.",
     "diagram": {
      "caption": "A failed clean task retries and blocks the load instead of hiding.",
      "kind": "quality",
      "nodes": [
       "Clean task fails",
       "Retry task twice",
       "Alert on failure",
       "Load stays blocked"
      ],
      "title": "Failure Stays Visible"
     },
     "heading": "Failure, Retries And Alerts"
    },
    {
     "body": "Data pipelines often need to rerun the past. A bug may have dropped order 103 last Tuesday, or a corrected amount may arrive for a date already published. Orchestration gives each run a logical date and a visible history, so the team can backfill that date without pretending today is Tuesday.\n\nThat history also answers ordinary questions quickly. Which run produced this table, how long did cleaning take, and did the quality check pass before loading? With cron, those answers hide across machines and log files, and a careful audit can take longer than fixing the original problem.",
     "diagram": {
      "caption": "History shows the failed Tuesday run, so only that date is rerun.",
      "kind": "table",
      "nodes": [
       "Tuesday run failed",
       "Fix cleaning bug",
       "Backfill Tuesday only",
       "Revenue corrected"
      ],
      "title": "Backfill One Date"
     },
     "heading": "Backfill And History Matter"
    },
    {
     "body": "Orchestration is not free, and cron is not foolish. Airflow needs a scheduler, a metadata database, workers, upgrades and people who understand them. For a single nightly housekeeping script with no downstream users, that machinery may cost more attention than the script itself ever saves.\n\nThe balance changes as dependencies, owners and deadlines grow. Once several jobs must agree on order, retries, backfills and alerts, orchestration pays for itself in calm, predictable mornings. A senior answer names that threshold plainly, rather than treating Airflow as a badge every pipeline must wear.",
     "diagram": {
      "caption": "Airflow adds moving parts, so the control must earn its keep.",
      "kind": "cluster",
      "nodes": [
       "Scheduler watches tasks",
       "Database stores history",
       "Workers run tasks",
       "Team owns upgrades"
      ],
      "title": "Cost Versus Control"
     },
     "heading": "When Cron Is Still Enough"
    }
   ],
   "diagram": {
    "caption": "Cleaning and loading wait for success, so pending order 102 never reaches revenue.",
    "kind": "flow",
    "nodes": [
     "Extract orders",
     "Clean orders",
     "Check order 102",
     "Load revenue 1245"
    ],
    "title": "Cron Versus Orchestration"
   },
   "example": "At 02:00 cron starts an extract, at 02:30 it starts cleaning, and at 03:00 it loads revenue even if the extract is still running. With orchestration, cleaning waits for the extract to succeed, order 102 stays out because it is pending with a missing amount, and orders 101 and 103 load as revenue 1245. If cleaning fails, the load stays blocked and the failed task can retry instead of publishing a partial total.",
   "exercise": "Write three cron lines for extract, clean and load, then redraw them as arrows showing the real dependencies. Mark where a retry and an alert belong, and note what happens to order 102 at each stage.",
   "explanation": "Orchestration is the layer that decides which data tasks run, in what order, and what happens when one fails. Cron only starts a command at a set time, so it cannot check that an extract finished before cleaning begins. An orchestrator such as Airflow stores dependencies, task states, retries and run history in one visible place. That visibility makes backfills, alerts and safe parallel work much easier to reason about. The trade-off is extra machinery to run and learn, which is worthwhile once several dependent jobs support real users.",
   "idea": "Cron starts jobs by time; orchestration runs them by dependency, state and recovery rules.",
   "interviewA": "Cron only triggers by time, so it cannot enforce dependencies, track task state, retry a failed step or backfill a logical date safely. Orchestration makes those rules explicit and visible, which matters once downstream users trust the output. I would still use cron for one independent, low-risk script with no downstream dependency. The choice depends on failure cost and coordination needs, not on fashion.",
   "interviewQ": "Why is cron not enough for a production data pipeline, and when would you still use it?",
   "interviewQuestions": [
    {
     "answer": "Cron only triggers by time, so it cannot enforce dependencies, track task state, retry a failed step or backfill a logical date safely. Orchestration makes those rules explicit and visible, which matters once downstream users trust the output. I would still use cron for one independent, low-risk script with no downstream dependency. The choice depends on failure cost and coordination needs, not on fashion.",
     "followUp": "How would you decide that a growing cron setup has crossed the line into needing orchestration?",
     "question": "Why is cron not enough for a production data pipeline, and when would you still use it?"
    },
    {
     "answer": "The graph can run the customers and clicks tasks side by side because neither depends on the other. The join or revenue task lists both as upstream dependencies, so it waits for both successes rather than a guessed time. This saves idle gaps on quiet days and stays safe on slow days. Cron can only imitate this with fixed times and extra checking scripts.",
     "followUp": "What should happen if clicks succeed but customers fail after all retries?",
     "question": "How does orchestration help when customers and clicks can load in parallel, but revenue needs both?"
    },
    {
     "answer": "The total suggests only order 101 loaded, so I would check whether cleaning ran before the extract had written order 103. Under cron that means hunting timestamps and logs across separate jobs. In Airflow I would open the run graph, inspect task states, durations and logs in one place, and see whether a dependency was missing or a task read a partial file. Then I would fix the dependency or the read logic and rerun the affected date.",
     "followUp": "How would you stop a partial file from being read even when the dependency looks correct?",
     "question": "Revenue shows 1200 instead of 1245, and order 103 is missing. How would you debug this under cron versus Airflow?"
    },
    {
     "answer": "The scheduler, metadata database and workers become shared infrastructure that needs capacity planning, monitoring and upgrades. Too many retries and alerts can create noise, so teams need sensible retry limits, alert ownership and clear service levels. Tasks must also be idempotent, because retries and backfills are normal rather than exceptional. Good naming, ownership and testing matter as much as the tool itself.",
     "followUp": "How would you prevent one team's heavy backfill from starving everyone else's daily runs?",
     "question": "What production problems appear as orchestration grows to hundreds of pipelines?"
    },
    {
     "answer": "The arrows state that each task waits for the previous task to succeed. Setting retries on the clean task lets a brief failure recover without running the load on bad data. The load stays blocked until cleaning eventually succeeds or the retries run out.\n```python\nextract_task = PythonOperator(task_id=\"extract\", python_callable=extract)\nclean_task = PythonOperator(task_id=\"clean\", python_callable=clean, retries=2)\nload_task = PythonOperator(task_id=\"load\", python_callable=load)\nextract_task >> clean_task >> load_task\n```",
     "followUp": "Why must the load task be idempotent before you trust those retries?",
     "question": "Write a small Airflow dependency chain for extract, clean and load, with two retries on clean."
    },
    {
     "answer": "Each run carries a logical date, so Tuesday's run can be identified and backfilled after the bug is fixed. The graph shows exactly which tasks rerun and whether the quality checks pass. Because the load replaces Tuesday's partition rather than appending blindly, revenue returns to 1245 without duplicating order 101. The run history also gives auditors a clear record of what changed.",
     "followUp": "What would you check before backfilling a whole month rather than one day?",
     "question": "A bug dropped order 103 last Tuesday. How does orchestration make the repair safer?"
    }
   ],
   "notice": [
    "Notice cleaning waits for extract success, not 02:30.",
    "Notice order 102 is checked before loading.",
    "Notice revenue 1245 comes from orders 101 and 103."
   ],
   "picture": "Think of cron as an alarm clock and orchestration as a conductor with a score. The alarm wakes everyone at once, while the conductor cues each section only when the previous one is ready.",
   "practiceQuestions": [
    {
     "hint": "Think about a clock on one side and a graph with memory on the other.",
     "modelAnswer": "Cron knows only the time at which to start a command. An orchestrator also knows dependencies between tasks, the state of each task, retry rules, alerts and the history of past runs. That extra knowledge lets it block downstream work after a failure and rerun a chosen date safely.",
     "question": "In your own words, what does cron know, and what does an orchestrator know that cron does not?"
    },
    {
     "hint": "Add only the completed orders that cleaning actually saw.",
     "modelAnswer": "Revenue 1200 is loaded, because cleaning started by the clock rather than after extract success. Order 103 was not yet visible, so its 45 was missed and the correct total of 1245 was not published. A dependency from extract to clean would have prevented the partial read.",
     "question": "Cron runs extract at 02:00, clean at 02:30 and load at 03:00. The extract is slow, so cleaning sees only order 101 (1200, completed) and misses order 103 (45, completed). What revenue is loaded, and why?"
    },
    {
     "hint": "Create three PythonOperator tasks, then join them with the >> operator.",
     "modelAnswer": "```python\nextract_task = PythonOperator(task_id=\"extract\", python_callable=extract)\nclean_task = PythonOperator(task_id=\"clean\", python_callable=clean, retries=2)\nload_task = PythonOperator(task_id=\"load\", python_callable=load)\nextract_task >> clean_task >> load_task\n```\nThe arrows enforce the order, and retries apply only to the clean task.",
     "question": "Write the Airflow lines that make clean wait for extract and load wait for clean, with retries=2 on clean. Assume extract, clean and load are Python functions."
    },
    {
     "hint": "Read each arrow as 'must succeed before'.",
     "modelAnswer": "The dependencies are reversed, so load must succeed before clean, and clean before extract. The chain should be extract_task >> clean_task >> load_task. As written, the load can publish stale or empty revenue before any new orders are extracted.",
     "question": "Spot the bug: a DAG ends with load_task >> clean_task >> extract_task, yet the team expects extract to run before clean and load. What is wrong?"
    },
    {
     "hint": "Think logical date, backfill and replacing one partition rather than appending.",
     "modelAnswer": "Fix the cleaning bug, then backfill Tuesday's logical date so extract, clean, quality checks and load rerun for that date only. The load should replace Tuesday's partition idempotently, restoring revenue to 1245 from orders 101 and 103 without duplicating order 101. Check the run history and quality results before telling users the figure is corrected.",
     "question": "A cleaning bug dropped order 103 (45, completed) last Tuesday, and Tuesday's revenue was published as 1200. Describe a safe repair using orchestration."
    },
    {
     "hint": "Separate 'did tasks run in order' from 'did the logic accept valid rows'.",
     "modelAnswer": "No, it is mainly a data logic and quality failure, because orchestration controlled execution but the rules allowed a pending order with a missing amount into revenue. The clean or quality task should exclude or quarantine order 102 and check for missing amounts. Correct revenue is 1200 + 45 = 1245.",
     "question": "Orders are 101 (1200, completed), 102 (amount missing, pending) and 103 (45, completed). The pipeline runs in the right order, but revenue is wrong because order 102 was included. Is this an orchestration failure?"
    }
   ],
   "teachBack": [
    "Why does a time gap between cron jobs fail to guarantee the right order?",
    "Which problems do dependencies, retries, alerts and backfills each solve?",
    "When is cron still the sensible choice, and what does Airflow cost you?"
   ],
   "videoVisual": "On a black background, three dark-glass cards for extract, clean and load sit in a row, each rimmed with a soft white glow. A thin clock ring pulses above the cards and tries to light them by time, so the load card glows while the extract card is still filling and the revenue figure flickers at 1200. The clock ring then fades, glowing arrows draw themselves between the cards, and each card lights only after the previous one turns green, with order 102 held in a dim amber outline. When the clean card flashes red, its arrow pulses twice for retries and the load card stays dark, until the clean card recovers and revenue 1245 glows calmly at the end."
  },
  "pyspark-4": {
   "code": "from pyspark.sql import SparkSession\nfrom pyspark.sql.types import DecimalType, IntegerType, StringType, StructField, StructType\n\nspark = SparkSession.builder.appName('read-orders').getOrCreate()\nschema = StructType([\n    StructField('order_id', IntegerType(), False),\n    StructField('amount', DecimalType(10, 2), True),\n    StructField('status', StringType(), True),\n])\norders = (spark.read.schema(schema)\n          .option('header', True).csv('data/orders.csv'))\nclicks = spark.read.json('data/clicks.json')\norders.show()\nclicks.printSchema()",
   "codeTitle": "read_csv_json.py",
   "commonMistakes": [
    {
     "fix": "Define an explicit schema so types stay stable when later files contain decimals, blanks, or new patterns. Keep inference for quick investigation only.",
     "mistake": "Using inferSchema in production because it worked during exploration."
    },
    {
     "fix": "Inspect the raw file and set header, delimiter, quote, and nullValue explicitly. A semicolon file read as commas often becomes one wide text column.",
     "mistake": "Assuming every CSV has a header and uses commas as the delimiter."
    },
    {
     "fix": "Keep order 102 with a null amount, because missing and zero mean different things. Decide deliberately how nulls should affect totals and reports.",
     "mistake": "Treating a missing amount as zero or dropping the whole row."
    },
    {
     "fix": "Use multiline for records spanning several lines, or ask the producer for one complete JSON object per line. Check for corrupt-record columns after reading.",
     "mistake": "Reading a pretty-printed JSON array as if it were JSON Lines."
    }
   ],
   "deepDive": [
    {
     "body": "CSV stores a table as plain text, with one row on each line and commas separating the columns. Order 101 might appear as `101,1200,completed`, while order 102 becomes `102,,pending` because its amount is missing. A header line can name those columns, so Spark knows the first value is the order identifier and the second is the amount.\n\nSpark reads the file and turns each line into a row, but CSV itself does not record whether 1200 is text, an integer, or a decimal. That weakness makes CSV easy to inspect and share, yet fragile when commas, quotes, line breaks, or empty values appear inside fields. A clear schema gives the simple format a reliable meaning.",
     "diagram": {
      "caption": "Each text line becomes a row, and order 102 keeps an empty amount.",
      "kind": "table",
      "nodes": [
       "101, 1200, completed",
       "102, , pending",
       "Header names columns",
       "Typed rows"
      ],
      "title": "CSV Lines Become Rows"
     },
     "heading": "CSV Is Plain Text Rows"
    },
    {
     "body": "JSON stores named values, so order 103 can carry its fields as `{\"order_id\": 103, \"amount\": 45, \"status\": \"completed\"}`. Unlike a CSV line, the names travel with every record, and values can be numbers, text, booleans, nulls, arrays, or nested objects. A click event might contain a customer object and a list of viewed products inside one record.\n\nSpark normally expects one complete JSON object on each line, often called JSON Lines or NDJSON. A pretty-printed file containing one large array needs the multiline option, because a single record then spans several lines. JSON is flexible for events and application data, although repeated field names make files larger and schemas less tidy.",
     "diagram": {
      "caption": "Named fields can hold nested customers and lists of click events.",
      "kind": "structure",
      "nodes": [
       "Order 103 object",
       "Named fields",
       "Nested customer",
       "Click events list"
      ],
      "title": "JSON Keeps Field Names"
     },
     "heading": "JSON Carries Named Nested Values"
    },
    {
     "body": "Inferring a schema means Spark samples or scans data and guesses each column type. That is convenient while exploring, but a file containing only orders 101 and 103 could make amount look like an integer, while a later file may contain 45.50 or an empty value. Guesses can also change between runs, quietly breaking downstream calculations and joins.\n\nAn explicit schema states that order_id is an integer, amount is a decimal or double, and status is a string before reading begins. Order 102 then keeps a null amount rather than becoming zero or text, which preserves an important business distinction. Explicit schemas also avoid an extra inference pass and make failures easier to explain.",
     "diagram": {
      "caption": "An explicit schema keeps types stable and preserves order 102 as null.",
      "kind": "quality",
      "nodes": [
       "Guessed amount type",
       "Explicit schema",
       "Order 102 null",
       "Stable DataFrame"
      ],
      "title": "Schema Prevents Guessing"
     },
     "heading": "Schema Stops Silent Guessing"
    },
    {
     "body": "Reader options describe details that the file cannot state clearly. For CSV, header says whether names are present, delimiter changes the separator, quote handles commas inside text, and nullValue defines which marker means missing. Timestamp and date formats also matter when values such as 13/12/2026 could otherwise be read in the wrong order.\n\nThe mode option decides what happens to malformed records. PERMISSIVE keeps bad fields as null where possible, DROPMALFORMED removes broken rows, and FAILFAST stops the job so somebody can inspect the source. For orders, silently dropping order 102 would hide a pending sale, so production jobs often capture corrupt records for investigation instead.",
     "diagram": {
      "caption": "Reader options decide whether messy records are kept, dropped, or investigated.",
      "kind": "quality",
      "nodes": [
       "Messy raw record",
       "Reader options",
       "Mode decision",
       "Kept or quarantined"
      ],
      "title": "Handling Bad Records"
     },
     "heading": "Options Handle Messy Files"
    },
    {
     "body": "Spark can read many CSV or JSON files in parallel when they sit in a folder, splitting work across executors. That works well for landing raw extracts, especially when file names or folders carry dates and each delivery is kept unchanged. Small files are a common problem, though, because thousands of tiny tasks create overhead before useful work begins.\n\nCSV and JSON are useful arrival formats, but neither is ideal for repeated analytical queries. They are row-based, weakly typed or verbose, and usually need parsing on every read. A common pattern is to validate the raw files, then write trusted data as Parquet for faster, typed, column-based processing.",
     "diagram": {
      "caption": "Raw text is validated once, then stored for faster repeated queries.",
      "kind": "flow",
      "nodes": [
       "Raw CSV JSON",
       "Validate and type",
       "Parquet trusted data",
       "Fast repeated queries"
      ],
      "title": "From Landing To Parquet"
     },
     "heading": "Reading Well At Scale"
    }
   ],
   "diagram": {
    "caption": "See two text formats become one typed table of orders.",
    "kind": "formats",
    "nodes": [
     "orders.csv lines",
     "orders.json objects",
     "Spark reader",
     "Typed DataFrame"
    ],
    "title": "CSV JSON To Rows"
   },
   "example": "Suppose orders.csv contains 101 with amount 1200 and status completed, 102 with a blank amount and status pending, and 103 with amount 45 and status completed. Reading it with a header and an explicit schema produces three rows, with order 102 keeping a null amount rather than becoming zero. The same three orders as JSON lines produce the same DataFrame, except each record already carries its field names.",
   "exercise": "In 5-10 minutes, create orders.csv and orders.json with orders 101, 102, and 103, then read both using the same explicit schema. Compare show() and printSchema() for each result and note what happens to order 102's missing amount.",
   "explanation": "Reading CSV and JSON in PySpark means turning plain-text files into a DataFrame with named rows and columns. CSV gives one record per line with values separated by a delimiter, while JSON gives named fields and can hold nested objects and arrays. The reader needs options for details such as headers, delimiters, multiline records, and missing values, plus a schema that states the intended types. Without that guidance, Spark may guess types, turn bad values into nulls, or drop records without making the loss obvious. These formats are excellent for receiving data from other systems, but their weak typing and repeated parsing make them a poor home for repeated analysis.",
   "idea": "PySpark turns CSV lines and JSON objects into typed DataFrame rows, but only a clear schema and reader options make that translation trustworthy.",
   "interviewA": "I would treat both as untrusted landing formats and define the schema and reader options explicitly, including the header, delimiter, null marker, and whether JSON records span multiple lines. I would also choose a deliberate mode for malformed records and capture corrupt input rather than silently losing rows such as pending order 102. After validating counts, nulls, and key fields, I would write trusted data to Parquet for repeated use. That keeps ingestion flexible while giving downstream jobs stable types and faster reads.",
   "interviewQ": "How would you read CSV and JSON reliably in production PySpark, rather than relying on defaults?",
   "interviewQuestions": [
    {
     "answer": "I would define the schema and reader options explicitly, including the header, delimiter, null marker, and whether JSON records span multiple lines. I would choose a deliberate mode for malformed records and capture corrupt input rather than silently losing pending order 102. After validating counts, nulls, and key fields, I would write trusted data to Parquet. That keeps ingestion flexible while giving downstream jobs stable types and faster reads.",
     "followUp": "How would you prove that no records were lost during ingestion?",
     "question": "How would you read CSV and JSON reliably in production PySpark, rather than relying on defaults?"
    },
    {
     "answer": "CSV suits flat, tabular extracts where every row has the same columns, such as the three orders with an identifier, amount, and status. JSON suits events and application data where fields may be nested, optional, or contain arrays, such as clicks with a customer object. CSV is compact and simple but carries no types or field names in each row. JSON is self-describing but verbose, and both usually need conversion before repeated analytical use.",
     "followUp": "What would you do if a supposedly flat CSV started containing nested address data?",
     "question": "When would you choose CSV, and when would you choose JSON, for data arriving into Spark?"
    },
    {
     "answer": "I would inspect the raw file before changing the schema, checking whether it is JSON Lines, a pretty-printed array, truncated, or compressed unexpectedly. If one record spans several lines, I would enable multiline or have the producer emit one object per line. I would also compare the expected field names and types with a small sample read in permissive mode. Once the shape is clear, I would apply an explicit schema and add checks for corrupt records.",
     "followUp": "Why can multiline JSON reduce parallelism on a very large file?",
     "question": "A JSON read returns mostly nulls and a corrupt-record column. How do you debug it?"
    },
    {
     "answer": "Spark is spending much of its time listing files, scheduling tasks, and opening tiny inputs rather than processing useful data. I would check file sizes, compression, and whether the source can deliver fewer, larger files. For the landing layer, I would compact validated data into reasonably sized Parquet files, using repartitioning where needed. I would avoid a blind coalesce to one partition, because that can create a bottleneck and memory pressure.",
     "followUp": "How would you choose a sensible target file size for the compacted output?",
     "question": "A folder contains 20,000 tiny JSON files and the read is slow. What is happening, and what would you change?"
    },
    {
     "answer": "Define the schema before reading so amount stays decimal and NA becomes null. Set the header, delimiter, and null marker explicitly rather than trusting defaults. Then validate the row count and null amounts before using the data.\n```python\nschema = StructType([\n    StructField('order_id', IntegerType(), False),\n    StructField('amount', DecimalType(10, 2), True),\n    StructField('status', StringType(), True),\n])\norders = (spark.read.schema(schema)\n    .option('header', True)\n    .option('delimiter', ';')\n    .option('nullValue', 'NA')\n    .csv('data/orders.csv'))\n```",
     "followUp": "What changes if the amount column contains values such as 1,200.50 with a thousands separator?",
     "question": "Write PySpark code to read a semicolon-delimited CSV with a header, where NA means a missing amount."
    },
    {
     "answer": "I would read it with an explicit schema that describes the customer structure and the array element type. Then I would select customer.id as a flat column and use explode on items when each item needs its own row. I would keep the original event identifier on every exploded row so the result can be traced back. If empty arrays matter, I would use explode_outer so those clicks are not silently lost.",
     "followUp": "When would you keep items as an array instead of exploding it?",
     "question": "Click JSON contains a nested customer object and an items array. How do you make it analysable?"
    }
   ],
   "notice": [
    "Notice order 102 keeps a missing amount.",
    "Notice both files feed one Spark reader.",
    "Notice the DataFrame carries named, typed columns.",
    "Notice raw text becomes rows for analysis."
   ],
   "picture": "Picture CSV as a neat notebook page where position gives each value its meaning. Picture JSON as labelled parcels, where every value carries its name and smaller parcels can sit inside.",
   "practiceQuestions": [
    {
     "hint": "Think about where the field names live and what an empty amount looks like in each format.",
     "modelAnswer": "CSV stores each order as one line of separated values, such as 101,1200,completed and 102,,pending, with meaning coming from column position and possibly a header. JSON stores named fields in each record, such as order_id, amount, and status, and can also hold nested objects and arrays. Neither format should be trusted to define production types by itself, so Spark still needs an explicit schema.",
     "question": "In your own words, explain the difference between CSV and JSON using orders 101, 102, and 103."
    },
    {
     "hint": "Ask whether missing means the same thing as a real amount of zero.",
     "modelAnswer": "Order 102 shows null for amount. The empty field means the amount is missing, not zero, and the explicit decimal schema allows that column to be nullable. Orders 101 and 103 show 1200.00 and 45.00, while their statuses remain completed and order 102 remains pending.",
     "question": "A CSV has a header and rows 101,1200,completed, 102,,pending, and 103,45,completed. It is read with amount as DecimalType(10, 2). What does order 102 show for amount, and why?"
    },
    {
     "hint": "Use spark.read.json, then filter on the status column before selecting.",
     "modelAnswer": "```python\norders = spark.read.json('data/orders.json')\ncompleted = (orders\n    .filter(orders.status == 'completed')\n    .select('order_id', 'amount'))\ncompleted.show()\n```\nWith the running example, this returns order 101 with amount 1200 and order 103 with amount 45. Order 102 is excluded because it is pending.",
     "question": "Write PySpark code to read data/orders.json as JSON Lines and select order_id and amount for completed orders only."
    },
    {
     "hint": "Check each fact about the file against the options that were actually set.",
     "modelAnswer": "Spark still expects commas, so each semicolon-separated line is likely to become one text column rather than order_id, amount, and status. The NA marker is also not declared, and there is no explicit schema to control types. The fix is to set delimiter to ';', nullValue to 'NA', keep header as True, and supply an explicit schema.",
     "question": "Spot the bug: a file uses semicolons, has a header, and marks missing amounts as NA, but the code is spark.read.option('header', True).csv('orders.csv'). What goes wrong?"
    },
    {
     "hint": "Separate the formatting options from the decision about broken records.",
     "modelAnswer": "I would set header, delimiter, and quote explicitly, define an explicit schema, and declare the missing-value marker if one is used. I would choose a deliberate mode and capture corrupt records for investigation rather than silently dropping them. After reading, I would check row counts, duplicate order identifiers, null amounts, and status values before writing trusted data, usually as Parquet.",
     "question": "A supplier sends a daily CSV with quoted customer names containing commas, amounts that may be blank, and occasional broken rows. What reader settings and checks would you use?"
    },
    {
     "hint": "Count the rows before and after, then think about traceability.",
     "modelAnswer": "Exploding items turns one click row into three rows, one for each product. Each resulting row should keep the click or event identifier and the customer identifier, such as customer.id selected as customer_id. That preserves traceability, while explode_outer would be needed if clicks with empty item arrays must also survive.",
     "question": "A click record has customer as a nested object and items as an array of three products. What happens if you explode items, and what should you keep on each resulting row?"
    }
   ],
   "teachBack": [
    "What does CSV store well, and what important information does it leave out?",
    "When does JSON need the multiline option, and what problem does that solve?",
    "Why is an explicit schema safer than inferring types in production?"
   ],
   "videoVisual": "On a black dark-glass background, three glowing CSV lines slide in from the left while three JSON objects with softly lit braces arrive from the right. Both streams merge into one calm glass table showing orders 101, 102, and 103, with order 102's empty amount cell pulsing amber rather than turning into zero. A thin schema outline then locks around the columns as the voice points out headers, delimiters, nested fields, and the move from raw text to typed rows, with no top labels, no dock, and no falling stars."
  },
  "sql-6": {
   "code": "SELECT\n  status,\n  COUNT(*) AS order_count,\n  COUNT(amount) AS amount_count,\n  SUM(amount) AS total_amount,\n  AVG(amount) AS avg_amount\nFROM orders\nGROUP BY status\nORDER BY status;",
   "codeTitle": "group_by_status.sql",
   "commonMistakes": [
    {
     "fix": "Aggregate amount with SUM, AVG, MIN or MAX, or add amount to GROUP BY if separate groups are intended. The completed group holds both 1200 and 45, so one raw amount is ambiguous.",
     "mistake": "People select raw amount beside status while grouping only by status."
    },
    {
     "fix": "Move aggregate conditions to HAVING, which runs after groups form. Keep WHERE for row conditions such as status = 'completed'.",
     "mistake": "People put COUNT(*) > 1 in WHERE to filter groups."
    },
    {
     "fix": "SUM ignores NULL and returns NULL when every amount in the group is NULL. Use COALESCE only when the business truly defines missing as zero.",
     "mistake": "People assume SUM(amount) returns 0 for pending because order 102 has no amount."
    },
    {
     "fix": "Group only by the columns that define the summary, such as status. Adding a unique key puts every order in its own group, so counts stay at 1.",
     "mistake": "People group by order_id as well as status and then wonder why nothing is summarised."
    }
   ],
   "deepDive": [
    {
     "body": "Think of the status column as a label stamped on every order. SQL reads each row, looks at its label, and places it with other rows carrying the same label. Orders 101 and 103 both say completed, so they land together. Order 102 says pending, so it starts a group of its own. Nothing is added up yet at this stage. The database has simply sorted the rows into piles that share a key.\n\nOnce the piles exist, each pile is reduced to one row. That is why three orders become two result rows here. If a million completed orders arrived, they would still become one completed row. The number of output rows equals the number of distinct grouping values, not the number of input rows.",
     "diagram": {
      "caption": "Rows with the same status land in the same pile.",
      "kind": "structure",
      "nodes": [
       "101 completed",
       "103 completed",
       "completed pile",
       "102 pending",
       "pending pile"
      ],
      "title": "Piles By Status"
     },
     "heading": "How grouping actually works"
    },
    {
     "body": "After grouping, aggregate functions work inside one pile at a time. COUNT(*) counts the rows in the pile, so completed gives 2 and pending gives 1. SUM(amount) adds the amounts it can see, giving 1245 for completed from 1200 plus 45. AVG(amount) divides that total by the number of known amounts, giving 622.5 for completed. MIN and MAX would give 45 and 1200 for the same group.\n\nYou may select the grouping column and aggregates, because those have one clear value per group. Selecting a raw amount beside status would be ambiguous, since the completed group holds both 1200 and 45. Strict databases reject that query rather than guessing which amount you meant.",
     "diagram": {
      "caption": "Each group reports its count, total and average on one row.",
      "kind": "table",
      "nodes": [
       "completed: 101, 103",
       "COUNT(*) = 2",
       "SUM = 1245",
       "one completed row"
      ],
      "title": "One Row Per Group"
     },
     "heading": "Aggregates inside each group"
    },
    {
     "body": "NULL means the amount is unknown, and aggregates treat unknown values carefully. COUNT(*) still counts order 102 as a row, so pending reports 1. COUNT(amount) counts only known amounts, so pending reports 0 while completed reports 2. SUM(amount) and AVG(amount) ignore NULL values rather than treating them as zero. Pending therefore shows NULL for both, because there is no known amount to add or average.\n\nThis difference matters in real reporting. Treating a missing amount as zero would quietly drag averages down and hide data quality problems. Keeping COUNT(*) beside COUNT(amount) makes the gap visible, so a pending total of NULL reads as unknown, not as worthless.",
     "diagram": {
      "caption": "Order 102 counts as a row, but its missing amount is ignored.",
      "kind": "quality",
      "nodes": [
       "102 pending NULL",
       "COUNT(*) = 1",
       "COUNT(amount) = 0",
       "SUM = NULL"
      ],
      "title": "NULL Is Not Zero"
     },
     "heading": "NULLs, counts and sums"
    },
    {
     "body": "WHERE and HAVING filter at different moments, and mixing them up is common. WHERE removes individual rows before grouping, so WHERE status = 'completed' would discard order 102 entirely. HAVING removes whole groups after aggregation, so HAVING COUNT(*) > 1 keeps completed and drops pending. A condition on an aggregate belongs in HAVING, because the count does not exist until the group has been formed.\n\nUse both when the question needs both. You might keep only completed orders with WHERE, group by customer, then keep customers with more than five orders using HAVING. Filtering early with WHERE also helps performance, because fewer rows need to be grouped.",
     "diagram": {
      "caption": "WHERE filters rows before grouping, HAVING filters groups afterwards.",
      "kind": "flow",
      "nodes": [
       "all order rows",
       "WHERE filters rows",
       "GROUP BY status",
       "HAVING filters groups",
       "final group rows"
      ],
      "title": "WHERE Then HAVING"
     },
     "heading": "Filtering groups with HAVING"
    },
    {
     "body": "Grouping by more than one column makes smaller, finer groups. GROUP BY status, customer_id creates one row for each status and customer pair, so a customer with both completed and pending orders appears twice. Adding keys always increases or keeps the number of groups, never reduces it. Choose keys that match the question exactly, because extra keys split totals that should stay together.\n\nAt scale, grouping usually means moving data. In Spark, rows with the same key must meet on the same executor, which causes a shuffle across the network. A very common key, such as completed in a huge orders table, can overload one executor while others sit idle. Filtering early and pre-aggregating where possible keeps that cost under control.",
     "diagram": {
      "caption": "At scale, matching keys travel across the network to meet.",
      "kind": "shuffle",
      "nodes": [
       "orders across executors",
       "shuffle by status",
       "completed meets together",
       "one row each"
      ],
      "title": "Same Key, Same Executor"
     },
     "heading": "Multiple keys and scale"
    }
   ],
   "diagram": {
    "caption": "Completed orders merge into one row, while pending stays separate.",
    "kind": "structure",
    "nodes": [
     "101, 103 completed",
     "102 pending NULL",
     "GROUP BY status",
     "2 rows out"
    ],
    "title": "Rows Become Groups"
   },
   "example": "Orders 101 (1200, completed) and 103 (45, completed) fall into the completed group, while order 102 (amount missing, pending) forms the pending group. Grouping by status returns two rows: completed with count 2 and total 1245, and pending with count 1 and total NULL because its only amount is missing.",
   "exercise": "Spend five minutes writing a query over orders 101, 102 and 103 that groups by status and shows COUNT(*), COUNT(amount) and SUM(amount), predicting both rows before you run it. Then change it to keep only groups with more than one order, and note which clause you used and why.",
   "explanation": "GROUP BY sorts rows into groups that share the same value in one or more columns, such as status. Each group then produces exactly one output row, no matter how many rows went in. Aggregate functions such as COUNT, SUM and AVG summarise the rows inside each group. This turns detailed records into answers such as orders and revenue per status, per customer or per day. The trade-off is loss of detail, because individual orders disappear once they have been summarised.",
   "idea": "GROUP BY collapses rows sharing a value into one summarised row per group.",
   "interviewA": "The pending group contains only order 102, whose amount is NULL, and SUM ignores NULL values, so with nothing known to add it returns NULL rather than 0. Comparing COUNT(*) with COUNT(amount) exposes this, because pending would show 1 row but 0 known amounts. I would then check the source system to see whether pending orders legitimately have no amount yet or whether amounts are being lost. I would only wrap the sum in COALESCE to show 0 if the business confirms that missing truly means zero.",
   "interviewQ": "Your grouped report shows the pending total as NULL while completed shows 1245. How do you explain that, and how would you check whether it is a data problem?",
   "interviewQuestions": [
    {
     "answer": "The pending group contains only order 102, whose amount is NULL, and SUM ignores NULL values, so with nothing known to add it returns NULL rather than 0. Comparing COUNT(*) with COUNT(amount) exposes this, because pending would show 1 row but 0 known amounts. I would then check the source system to see whether pending orders legitimately have no amount yet or whether amounts are being lost. I would only wrap the sum in COALESCE to show 0 if the business confirms that missing truly means zero.",
     "followUp": "How would AVG(amount) behave for the pending group, and why?",
     "question": "Your grouped report shows the pending total as NULL while completed shows 1245. How do you explain that, and how would you check whether it is a data problem?"
    },
    {
     "answer": "WHERE filters individual rows before any groups are formed, so it can use raw columns such as status or amount. HAVING filters complete groups after aggregation, so it can test results such as COUNT(*) > 1 or SUM(amount) > 1000. With our orders, WHERE status = 'completed' removes order 102 before grouping, whereas HAVING COUNT(*) > 1 keeps the completed group and removes the pending group. Use WHERE as early as possible for row conditions, and reserve HAVING for conditions on aggregates.",
     "followUp": "Can HAVING be used without GROUP BY, and what would it mean?",
     "question": "What is the difference between WHERE and HAVING in a grouped query?"
    },
    {
     "answer": "The query groups by status, counts rows, sums amount, and applies the group filter in HAVING.\n\nSELECT status, COUNT(*) AS order_count, SUM(amount) AS total_amount\nFROM orders\nGROUP BY status\nHAVING COUNT(*) > 1;\n\nOn the running example it returns one row, completed with 2 orders and a total of 1245. Pending is removed because its group contains only order 102.",
     "followUp": "How would you also sort the surviving groups by total amount, largest first?",
     "question": "Write a query that returns, per status, the number of orders and total amount, keeping only statuses with more than one order."
    },
    {
     "answer": "The completed group contains two different amounts, 1200 from order 101 and 45 from order 103, so a single raw amount has no clear meaning. Strict SQL therefore requires every selected column to be either a grouping key or wrapped in an aggregate. Fix it by aggregating amount, for example with SUM(amount) or MAX(amount), depending on the question being asked. Adding amount to GROUP BY would also run, but it would split completed into separate groups and change the result.",
     "followUp": "Which databases historically allowed this, and why was that dangerous?",
     "question": "A colleague writes SELECT status, amount, COUNT(*) FROM orders GROUP BY status and the database rejects it. Why, and how do you fix it?"
    },
    {
     "answer": "Grouping by status forces a shuffle, because every row with the same status must reach the same executor to be aggregated together. If almost all orders are completed, that executor receives most of the data while others finish early, which is data skew. Spark can partly aggregate before the shuffle for sums and counts, so check that this is happening and filter unneeded rows early. For severe skew, a two-stage aggregation with a temporary salt key can spread the hot group out before combining partial results.",
     "followUp": "How would you prove skew from the Spark UI rather than guessing?",
     "question": "In Spark, you group a huge orders table by status and one executor runs far longer than the rest. What is happening and what can you do?"
    },
    {
     "answer": "On their own, both return one row per distinct status, so our three orders give completed and pending either way. The difference is intent and what else you can compute. GROUP BY lets you attach aggregates such as COUNT(*) and SUM(amount) to each status, while DISTINCT only removes duplicate rows from the selected columns. Choose DISTINCT for unique values, and GROUP BY when each value needs a summary.",
     "followUp": "What happens to NULL statuses in each version?",
     "question": "What is the difference between SELECT DISTINCT status and SELECT status FROM orders GROUP BY status?"
    }
   ],
   "notice": [
    "Notice orders 101 and 103 share completed.",
    "Notice order 102 stays alone as pending.",
    "Notice three input rows become two groups.",
    "Notice NULL amount does not block grouping."
   ],
   "picture": "Imagine sorting receipts into labelled trays by status. Each tray is then summarised on one card, however many receipts it holds.",
   "practiceQuestions": [
    {
     "hint": "Think about which orders share the same status value.",
     "modelAnswer": "Orders 101 and 103 are both completed, so they form one group and produce one row. Order 102 is the only pending order, so it forms the second group and produces the second row. GROUP BY returns one row per distinct status, not one row per order.",
     "question": "In your own words, why does grouping orders 101, 102 and 103 by status return two rows rather than three?"
    },
    {
     "hint": "Add the completed amounts together, and remember what SUM does with a missing amount.",
     "modelAnswer": "Completed returns n = 2 and total = 1245, from 1200 plus 45. Pending returns n = 1 and total = NULL, because order 102 is counted as a row but its missing amount is ignored by SUM, leaving nothing to add.",
     "question": "Predict the result of: SELECT status, COUNT(*) AS n, SUM(amount) AS total FROM orders GROUP BY status; using order 101 (1200, completed), order 102 (amount missing, pending) and order 103 (45, completed)."
    },
    {
     "hint": "The condition tests an aggregate, so it belongs after the grouping.",
     "modelAnswer": "SELECT status, AVG(amount) AS avg_amount\nFROM orders\nGROUP BY status\nHAVING AVG(amount) > 100;\n\nThis returns only completed, with an average of 622.5. Pending is excluded because its average is NULL, and NULL > 100 is not true.",
     "question": "Write a query that shows each status with its average amount, keeping only groups whose average is above 100."
    },
    {
     "hint": "Ask yourself when the count exists: before grouping, or after?",
     "modelAnswer": "WHERE runs before grouping, so COUNT(*) does not exist yet and the query fails. Move the condition to HAVING, which filters groups after aggregation:\n\nSELECT status, COUNT(*) AS n\nFROM orders\nGROUP BY status\nHAVING COUNT(*) > 1;\n\nThis returns completed with n = 2.",
     "question": "Spot the bug: SELECT status, COUNT(*) AS n FROM orders WHERE COUNT(*) > 1 GROUP BY status;"
    },
    {
     "hint": "Unknown and zero are different claims, so look for evidence of which one applies.",
     "modelAnswer": "Check COUNT(*) against COUNT(amount) for pending: here they are 1 and 0, showing order 102 exists but its amount is missing. Ask whether pending orders genuinely have no amount yet or whether data is being lost upstream. Only use COALESCE(SUM(amount), 0) if the business defines missing as zero, because showing 0 would claim the pending revenue is known to be nothing and would hide a possible data quality problem.",
     "question": "A finance report groups orders by status and shows the pending total as NULL, and a manager asks you to display 0 instead. What do you check and say before changing it?"
    },
    {
     "hint": "A group is now defined by the combination of both columns, not by status alone.",
     "modelAnswer": "Three rows. The groups are completed with amount 1200 (order 101), pending with amount NULL (order 102), and completed with amount 45 (order 103). Adding amount splits the completed orders apart because their amounts differ, so nothing is combined.",
     "question": "If you change GROUP BY status to GROUP BY status, amount, how many rows do orders 101 (1200, completed), 102 (amount missing, pending) and 103 (45, completed) produce, and what are the groups?"
    }
   ],
   "teachBack": [
    "Why do orders 101 and 103 become one row when grouping by status?",
    "Why is the pending total NULL rather than 0?",
    "When do you use HAVING instead of WHERE?"
   ],
   "videoVisual": "On a black background, three dark-glass order cards glow softly in the centre: 101 and 103 in teal for completed, 102 in amber with a dim NULL amount. The completed cards slide together and merge into one wider glass panel as a counter ticks to 2 and the total counts up to 1245, while the pending card settles alone and its total fades to NULL. The voice points out that three cards became two rows, then the completed panel pulses once to show one row per group. No labels sit at the top, there is no dock, and there are no falling stars."
  }
 },
 "laterAreas": [
  {
   "name": "AWS Data Engineering",
   "note": "S3, Glue, Redshift, EMR — job-market breadth after Azure."
  },
  {
   "name": "Apache Flink",
   "note": "True streaming processing beyond Kafka and Spark."
  },
  {
   "name": "Dagster & Modern Orchestration",
   "note": "Asset-based orchestration after Airflow."
  },
  {
   "name": "Data Mesh & Platform",
   "note": "Domain ownership, data products and internal platforms."
  }
 ],
 "special": {
  "concepts-7": {
   "videoDate": "2026-12-12",
   "status": "video-created",
   "note": "Video created before the schedule began — takes no Mon/Wed/Fri slot."
  }
 }
};
