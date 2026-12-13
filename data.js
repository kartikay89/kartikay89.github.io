// Kartikay's Learning Dashboard — curriculum + full lessons (static data).
// Progress, notes and generated starter lessons live only in the visitor's browser.
window.LEARNING_DATA = {
 "areas": [
  {
   "id": "sql",
   "name": "SQL",
   "short": "SQL",
   "color": "#2563eb",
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
   "color": "#eab308",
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
   "color": "#0ea5e9",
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
   "color": "#f97316",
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
   "color": "#a855f7",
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
   "color": "#ec4899",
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
   "color": "#14b8a6",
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
   "color": "#22c55e",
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
   "color": "#84cc16",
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
   "color": "#ef4444",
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
   "color": "#ff694b",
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
   "color": "#06b6d4",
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
   "color": "#3b82f6",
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
   "color": "#64748b",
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
   "color": "#f43f5e",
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
   "color": "#38bdf8",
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
   "color": "#8b5cf6",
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
   "color": "#16a34a",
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
   "color": "#6b7280",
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
   "color": "#ea7600",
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
   "idea": "An INNER JOIN keeps only rows with a match on both sides, so unmatched rows disappear without warning.",
   "explanation": "An INNER JOIN combines two tables by matching values in a shared key, such as customer_id. A row appears in the result only when that key finds a partner in the other table. Unmatched rows from either side are left out, with no error and no placeholder row. This makes INNER JOIN useful for clean matched records, but risky when missing reference data should still be reported. Checking row counts before and after the join helps reveal silent loss.",
   "example": "Customers are 1 Asha, 2 Ben, and 3 Cara, while order 101 belongs to customer 1, order 102 belongs to customer 2, and order 103 belongs to customer 4. The join returns order 101 (1200, completed) with Asha and order 102 (amount missing, pending) with Ben. Order 103 (45, completed) disappears because customer 4 is absent, and Cara disappears because she has no order.",
   "picture": "Picture a dance floor where each order needs its customer as a partner. Anyone left without a partner quietly leaves the floor.",
   "code": "-- Orders: 101, 102, 103\n-- Customers: 1, 2, 3\nSELECT\n  o.order_id,\n  o.amount,\n  o.status,\n  c.customer_name\nFROM orders AS o\nINNER JOIN customers AS c\n  ON o.customer_id = c.customer_id\nORDER BY o.order_id;\n-- Result: 101 and 102 only",
   "codeTitle": "inner_join.sql",
   "exercise": "Create the orders and customers from the example, run the INNER JOIN, and note which rows vanish from each side. Then add customer 4, run the query again, and explain why order 103 returns while Cara still does not.",
   "interviewQ": "Your INNER JOIN returns fewer rows than the orders table, yet no error occurs. How do you investigate whether that loss is correct?",
   "interviewA": "I would compare row counts and use an anti-join or LEFT JOIN with a NULL check to list the unmatched orders and customers. Then I would check for missing reference data, mistyped keys, and NULL join keys, because NULL never matches NULL. I would also check duplicate keys on the lookup side, since duplicates can multiply rows rather than remove them. The join stays INNER only if the business rule truly requires a match on both sides.",
   "notice": [
    "Notice order 103 vanishes without a matching customer.",
    "Notice Cara vanishes without a matching order.",
    "Notice order 102 stays despite its missing amount."
   ],
   "teachBack": [
    "Why do order 103 and Cara both disappear from the result?",
    "Why does order 102 stay even though its amount is missing?",
    "How would you prove whether the lost rows are expected?"
   ],
   "videoVisual": "On a black background, two dark-glass tables glide towards each other and matching customer_id cells glow soft green. Rows 101 and 102 lock together in the centre, while order 103 and Cara dim and slide away as the voice asks where they went. Keep the frame clean, with no top labels, no dock, and no falling stars.",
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
   }
  },
  "databricks-1": {
   "idea": "A warehouse stores clean tables, a lake stores raw files, and a lakehouse gives you tables on top of files.",
   "explanation": "A data warehouse stores data as clean, structured tables that are ready for SQL reports, but it is less suited to raw or messy files. A data lake stores raw files cheaply in their original form, including tables, JSON, images and clicks, but finding trustworthy data can become hard. A lakehouse keeps those files in open storage and adds a table layer on top, with schema, transactions and governance. That means one copy of the data can serve both reporting and machine learning without copying it between systems. The trade-off is that the table layer adds management and tooling, while a plain lake is simpler to dump data into.",
   "example": "Orders 101 (1200, completed) and 103 (45, completed) fit neatly into a warehouse table for a revenue report. In a lake, the same orders could arrive as raw JSON files beside click logs, including order 102 (amount missing, pending), with no clean table yet. In a lakehouse, those files stay in storage, but a table layer presents them as one governed orders table that SQL can query.",
   "picture": "Think of a warehouse as labelled shelves, a lake as a storage yard, and a lakehouse as labelled shelves built in the yard. You keep cheap storage, but you can still find things quickly.",
   "code": "-- Lakehouse: a table on files\nCREATE TABLE orders (\n  order_id INT,\n  amount DECIMAL(10, 2),\n  status STRING\n)\nUSING DELTA\nLOCATION 's3://lake/orders/';\nINSERT INTO orders VALUES\n  (101, 1200, 'completed'),\n  (102, NULL, 'pending'),\n  (103, 45, 'completed');",
   "codeTitle": "lakehouse_orders.sql",
   "exercise": "Draw three boxes for warehouse, lake and lakehouse, and place orders 101, 102 and 103 plus a click log in each one. Then write one sentence for each box saying what is easy and what is hard there.",
   "interviewQ": "When would you choose a lakehouse over a separate warehouse and lake?",
   "interviewA": "I would choose a lakehouse when the same data must serve SQL reporting and data science, and copying it between systems adds cost and delay. It keeps data in open file storage while adding schema enforcement, transactions and governance through the table layer. A warehouse can still suit tightly governed reporting alone, and a plain lake can suit cheap raw landing. The choice depends on query needs, governance and how much platform management the team can support.",
   "notice": [
    "Notice the warehouse shows a tidy orders table.",
    "Notice the lake shows raw files, not tables.",
    "Notice the lakehouse keeps both together."
   ],
   "teachBack": [
    "What does a warehouse store, and what is it best for?",
    "What does a lake store, and what can go wrong there?",
    "How does a lakehouse combine tables and files?"
   ],
   "videoVisual": "On a black background, three dark-glass panels appear side by side: a tidy orders table, a pile of raw files, and the same files with a glowing table outline above them. The table rows glow in the warehouse panel, the files drift loosely in the lake panel, then both align and glow together in the lakehouse panel as the voice points out tables, files, and both together.",
   "diagram": {
    "caption": "See clean tables, raw files, then both in one place.",
    "kind": "layers",
    "nodes": [
     "Warehouse: orders table",
     "Lake: raw files",
     "Lakehouse: both together"
    ],
    "title": "Warehouse, Lake, Lakehouse"
   }
  },
  "sql-1": {
   "idea": "SELECT chooses which columns come back — the rows stay, the view narrows.",
   "explanation": "SELECT is how you ask a table for specific columns: you name the columns you want, in the order you want them, and the database returns a new table containing just those columns for every row. The original table is never changed, because a query reads data rather than editing it, and the result is itself a table that later clauses can filter, sort and join. Writing SELECT * asks for every column, which is handy while exploring but wasteful and fragile in real pipelines, where naming columns explicitly keeps the result stable when the table grows a new column. Almost every SQL statement you will ever write starts with this one choice: which columns do I actually need?",
   "example": "Ask for SELECT amount, status FROM orders and all three orders come back, but only two facts about each: 1200 completed, missing pending, 45 completed. Order 102's empty amount is still there to notice — SELECT chose the columns, it did not clean or hide any rows.",
   "picture": "A wide spreadsheet, and you cover every column except the two you need with your hands. Nothing is deleted — you are only choosing what to look at. SELECT is those two hands.",
   "code": "SELECT amount, status\nFROM orders;\n\n-- amount | status\n-- 1200   | completed   (order 101)\n-- NULL   | pending     (order 102)\n-- 45     | completed   (order 103)",
   "codeTitle": "select_columns.sql",
   "exercise": "From the orders table, write a query that returns only order_id and status. Then swap the column order and run it again. What changed, and what stayed exactly the same?",
   "interviewQ": "Why avoid SELECT * in production queries?",
   "interviewA": "SELECT * reads every column, which wastes I/O and network when only a few are needed, and it breaks silently when the table schema changes — a new column suddenly flows downstream. Naming columns explicitly is cheaper, clearer about intent, and stable against schema drift.",
   "notice": [
    "Notice all three orders return — SELECT narrows columns, not rows.",
    "Order 102's missing amount is still visible.",
    "The original table is untouched; only the view changed."
   ],
   "teachBack": [
    "What does SELECT choose, and what does it leave alone?",
    "Does a SELECT change the original table?",
    "When is SELECT * acceptable, and when is it not?"
   ],
   "videoVisual": "Black background. A dark-glass orders table glows with all its columns; the amount and status columns light up and slide forward together while the rest dim back. All three rows stay — order 102's empty amount cell pulses gently amber.",
   "diagram": {
    "caption": "All three orders return; only the columns you name are shown.",
    "kind": "table",
    "nodes": [
     "Orders table",
     "SELECT amount, status",
     "Two columns back"
    ],
    "title": "Choose the columns"
   }
  },
  "python-1": {
   "idea": "A variable is a name stuck on a value, so your code can talk about it.",
   "explanation": "A variable is a name attached to a value, created the moment you assign with =, so later lines can use the name instead of repeating the value. Every value also has a type — whole numbers are int, decimals are float, text is str, true-or-false is bool — and the type decides what operations make sense, because adding two numbers works while adding a number to text does not. Python figures the type out from the value itself, and reassigning a name simply moves the label to a new value. Choosing clear names like amount and status, rather than x and y, is what makes pipeline code readable months later.",
   "example": "Write amount = 1200 and status = \"completed\" for order 101, and Python remembers both under their names; print(amount) shows 1200 without you typing the number again. For order 102 the amount is missing, so amount = None says that honestly — None is Python's way of writing 'no value here', the same empty cell we saw in the table.",
   "picture": "Labelled jars on a kitchen shelf: one says 'rice', one says 'lentils'. The label is not the food — it is how you find the food again. A variable is the label; the value is what is inside the jar.",
   "code": "order_id = 101\namount = 1200\nstatus = \"completed\"\n\nprint(order_id, amount, status)\nprint(type(amount))   # <class 'int'>\n\namount = None         # order 102: amount missing\nprint(amount)         # None — not zero, honestly empty",
   "codeTitle": "variables.py",
   "exercise": "Create variables for order 103 (amount 45, completed) and print them. Then reassign amount to 50 and print again. Which line changed the label, and what happened to the old value?",
   "interviewQ": "What are Python's basic types, and why does type matter in data work?",
   "interviewA": "The basics are int, float, str, bool and NoneType. Type matters because operations depend on it: '1200' the string will not add to 45 the number, and silent type drift — numbers arriving as text from a CSV — is one of the most common pipeline bugs. Seniors check types at the boundary, not after the failure.",
   "notice": [
    "Notice the name is a label — the value lives behind it.",
    "1200 is an int; \"completed\" is a str. Types decide what works.",
    "Order 102's missing amount becomes None, not zero."
   ],
   "teachBack": [
    "In your own words, what is a variable?",
    "What type is 1200, and what type is \"completed\"?",
    "Why is None the honest value for order 102's amount, not 0?"
   ],
   "videoVisual": "Black background. Three glowing jars appear, labels fading in one by one: order_id, amount, status. Values settle inside — 101, 1200, completed. Then the amount jar empties and its label reads None while the voice points out order 102.",
   "diagram": {
    "caption": "Each name points at one value, and the value has a type.",
    "kind": "structure",
    "nodes": [
     "order_id = 101",
     "amount = 1200",
     "status = completed"
    ],
    "title": "Names on values"
   }
  },
  "sql-2": {
   "idea": "WHERE keeps only the rows that pass your condition — the rest never come back.",
   "explanation": "WHERE filters rows by a condition that is tested against every row in the table: rows where the condition is true are returned, rows where it is false are left out, and the original table is never changed. It pairs with SELECT, which chooses the columns, so together they answer the two basic questions of SQL — which columns, and which rows. One subtlety matters immediately: a comparison against NULL is never true, not even NULL = NULL, because NULL means unknown rather than a value, so missing data needs IS NULL to be found. Filtering early is also a performance habit, since every row WHERE removes is a row the rest of the query never has to carry.",
   "example": "Run SELECT order_id, amount FROM orders WHERE status = 'completed' and the bouncer checks all three orders: 101 passes with 1200, 103 passes with 45, and 102 is turned away because it is still pending. The result is exactly the clean pair every total wants — and notice the missing amount never even reached the answer.",
   "picture": "A bouncer at a door with one instruction: only completed orders get in. Every row is checked against the rule; the ones that pass walk through, the rest turn away. WHERE is that bouncer.",
   "code": "SELECT order_id, amount\nFROM orders\nWHERE status = 'completed';\n\n-- order_id | amount\n-- 101      | 1200\n-- 103      | 45\n-- (102 is pending, so it never comes back)",
   "codeTitle": "where_filter.sql",
   "exercise": "Write a query returning only pending orders. Then write one returning orders with amount greater than 100. For each, say out loud which of 101, 102, 103 pass before you run it.",
   "interviewQ": "What is the difference between WHERE and HAVING?",
   "interviewA": "WHERE filters individual rows before any grouping happens; HAVING filters groups after GROUP BY and aggregation. So WHERE status = 'completed' removes pending orders row by row, while HAVING COUNT(*) > 10 keeps only groups with more than ten rows. Using WHERE where possible is also faster, because fewer rows reach the aggregation.",
   "notice": [
    "Notice order 102 turned away — pending fails the condition.",
    "SELECT picked the columns; WHERE picked the rows.",
    "NULL never equals anything — use IS NULL to find it."
   ],
   "teachBack": [
    "What does WHERE test, and what happens to rows that fail?",
    "Why does order 102 not appear in the completed result?",
    "How do you find rows where amount is missing?"
   ],
   "videoVisual": "Black background. Orders 101, 102, 103 drift towards a glowing gate labelled by the condition. The gate opens for 101 and 103, which settle into a clean table; 102 pauses at the gate, dims, and slides aside while the voice explains it was pending.",
   "diagram": {
    "caption": "The condition tests every row; only completed orders pass.",
    "kind": "table",
    "nodes": [
     "All orders",
     "WHERE completed",
     "101 and 103"
    ],
    "title": "Filter the rows"
   }
  },
  "concepts-1": {
   "idea": "Data is a recorded fact about something that happened.",
   "explanation": "Data is a recorded fact about something that happened: when an event occurs, we write down its details as values, and that record is data. One recorded event becomes one row, each kind of fact becomes one column, and many rows sharing the same columns form a table — which is why data can be searched, summed and compared. Real data is rarely perfect, though: values go missing, formats drift, and duplicates creep in, and turning that mess into tables other people can trust is exactly the data engineer's job. Data also comes in shapes, from neat structured tables, to flexible semi-structured JSON, to unstructured photos and free text.",
   "example": "Someone buys a phone for 1200 and pays: that single moment becomes order 101, amount 1200, status completed — one row. Order 103 is the same shape with amount 45, but order 102 is still pending and its amount is missing, so a sales total that blindly adds the column would silently be wrong. That one empty cell is why pipelines need cleaning and checks.",
   "picture": "Someone orders a phone. In that one moment, several facts are born: who ordered, what they ordered, how much it cost, when it happened, and whether it was paid. Write those facts down, and you have data. Data is simply life, recorded.",
   "code": "orders = [\n    {\"order_id\": 101, \"amount\": 1200, \"status\": \"completed\"},\n    {\"order_id\": 102, \"amount\": None, \"status\": \"pending\"},\n    {\"order_id\": 103, \"amount\": 45,   \"status\": \"completed\"},\n]\n\nfor order in orders:\n    print(order)",
   "codeTitle": "what_is_data.py",
   "exercise": "Write down 5 events from your own day (woke up, made coffee, sent a message…). For each, note what happened, when, and one number about it. You just designed a tiny table — that is data engineering in miniature.",
   "interviewQ": "What is data, and why does it need engineering?",
   "interviewA": "Data is recorded facts about events. On its own it is messy — missing values, duplicates, mixed formats. Data engineering turns raw records into trusted, organised tables that analysts and products can rely on.",
   "notice": [
    "Everyday events — a tap, an order, a payment — turn into rows.",
    "Order 101 is complete; order 102 is pending with a missing amount.",
    "The same three orders will follow us through many episodes."
   ],
   "teachBack": [
    "In your own words, what is data?",
    "What is the difference between an event and a row?",
    "Why is order 102 a problem, and whose job is it to fix it?"
   ],
   "videoVisual": "Black background. A soft tap of light becomes order 101, then settles into a glowing row. Orders 102 and 103 join it; the three rows align into a clean dark-glass table. Order 102's empty amount cell pulses gently amber while the voice points it out.",
   "diagram": {
    "title": "See it first",
    "caption": "Data is a recorded fact about something that happened.",
    "kind": "flow",
    "nodes": [
     "Everyday events — a tap, an order, a payment — turn into rows",
     "Order 101 is complete; order 102 is pending with a missing amoun",
     "The same three orders will follow us through many episodes"
    ]
   }
  },
  "pyspark-1": {
   "idea": "Spark splits one big job across many machines, so data too large for one computer still gets processed.",
   "explanation": "Spark exists for the moment data outgrows one computer: a single machine has limited memory and does one thing at a time, so instead of buying a bigger machine, Spark spreads the work across many. It splits the data into slices called partitions, sends each slice to a worker machine called an executor, and they all process their slice at the same time before the partial answers are combined. You still write ordinary Python through PySpark — you describe what should happen, and Spark decides how to spread it. The cost of this power is coordination: moving data between machines (a shuffle) is slow, so good Spark code moves data as little as possible, and for small data plain Python is simply faster.",
   "example": "Our three orders — 101 for 1200, 102 pending, 103 for 45 — fit on one laptop without breaking a sweat, so Spark would be pure overhead. But imagine three billion orders: one machine runs out of memory, while a hundred executors each count their own slice of partitions and the driver adds up a hundred small numbers into the final total.",
   "picture": "Imagine counting every order your company has ever received — not three orders, but three billion. One laptop would take days and run out of memory. Now imagine a hundred laptops, each counting its own slice, then adding the answers together. That is Spark.",
   "code": "from pyspark.sql import SparkSession\n\nspark = SparkSession.builder.appName(\"why-spark\").getOrCreate()\n\norders = spark.read.csv(\"orders.csv\", header=True)\n\nprint(orders.count())   # Spark spreads this counting\n                        # across every executor",
   "codeTitle": "why_spark.py",
   "exercise": "Check the size of a file on your laptop and your machine's RAM. Then answer: if your orders file were 500 GB, which step breaks first on one machine — storing it, loading it into memory, or counting it? Write one sentence for each.",
   "interviewQ": "When would you use Spark instead of plain Python or pandas?",
   "interviewA": "When the data no longer fits comfortably in one machine's memory, or the processing time on one machine misses the deadline. For small data, pandas is simpler and faster because Spark's coordination overhead is not worth it. The senior answer names the threshold, not just the tool.",
   "notice": [
    "Three orders fit on one machine; three billion do not.",
    "The data is split into partitions before any work happens.",
    "You write Python once; Spark decides how to spread it."
   ],
   "teachBack": [
    "What two limits does one machine hit as data grows?",
    "What is a partition, in one sentence?",
    "Why is Spark the wrong tool for our three orders?"
   ],
   "videoVisual": "One small glowing machine tries to hold a growing river of order rows and starts to strain. The river splits into calm parallel streams, each flowing into its own machine; the partial counts merge back into one number. Orders 101, 102, 103 ride the first stream.",
   "diagram": {
    "title": "See it first",
    "caption": "Spark splits one big job across many machines, so data too large for one computer still gets processed.",
    "kind": "flow",
    "nodes": [
     "Three orders fit on one machine; three billion do not",
     "The data is split into partitions before any work happens",
     "You write Python once; Spark decides how to spread it"
    ]
   }
  },
  "dsa-1": {
   "idea": "An algorithm is a precise recipe of steps that turns an input into an output.",
   "explanation": "An algorithm is a precise recipe that turns an input into an output: it takes something in, follows steps decided completely in advance, and produces a result, with no guessing anywhere. The same problem usually has many possible algorithms, so choosing well is the real skill — a good algorithm is correct for every valid input and stays efficient in time and memory as the input grows, which is what Big O describes. Algorithms work on data structures, the containers that hold the data, so the two are really one subject: containers plus recipes, chosen together.",
   "example": "To find the largest order amount in [1200, 45, 300], remember the first value, 1200, then compare each next value against it and keep whichever is bigger. Neither 45 nor 300 beats 1200, so the output is 1200 — the same answer on every run, because every step was decided before the recipe started.",
   "picture": "A cooking recipe says: take these ingredients, do these steps in this order, get this dish. An algorithm is the same idea for a computer — no tasting, no guessing, just steps so clear that a machine can follow them without understanding anything.",
   "code": "amounts = [1200, 45, 300]   # input\n\nlargest = amounts[0]\nfor amount in amounts:\n    if amount > largest:\n        largest = amount\n\nprint(largest)              # output: 1200",
   "codeTitle": "algorithm.py",
   "exercise": "Write the recipe, in plain words, for finding the smallest amount in [1200, 45, 300] — input, steps, output. Then change one step on purpose and see how the answer breaks. That fragility is why precision matters.",
   "interviewQ": "What is an algorithm, and how do you judge whether one is good?",
   "interviewA": "An algorithm is a finite, precise sequence of steps that transforms an input into an output. A good one is correct for every valid input, and efficient in time and memory as the input grows — which we describe with Big O notation rather than stopwatch timings.",
   "notice": [
    "The recipe never guesses: every step is decided in advance.",
    "The 'largest so far' value only changes when a bigger one appears.",
    "Same input, same output, every single run."
   ],
   "teachBack": [
    "What are the three parts of every algorithm?",
    "Walk me through finding the largest amount, step by step.",
    "Two algorithms solve the same problem — what makes one better?"
   ],
   "videoVisual": "Three glowing amount cards — 1200, 45, 300 — pass one by one under a soft spotlight. A 'largest so far' marker sits on 1200 and never moves; 45 and 300 dim as they are compared and set aside. The final card glows: 1200.",
   "diagram": {
    "title": "See it first",
    "caption": "An algorithm is a precise recipe of steps that turns an input into an output.",
    "kind": "flow",
    "nodes": [
     "The recipe never guesses: every step is decided in advance",
     "The 'largest so far' value only changes when a bigger one appear",
     "Same input, same output, every single run"
    ]
   }
  },
  "concepts-2": {
   "idea": "A table is rows of events sharing the same columns of facts.",
   "explanation": "A table is a set of rows that all share the same columns: each row is one recorded event, and each column is one kind of fact repeated for every event, like amount or status. That shared shape is what makes data queryable — because every row has an amount column, you can ask for the sum of all amounts in one breath, and reading down a column answers a different question from reading across a row. Columns also carry types, so amount is a number and status is text, and broken type promises are a classic cause of pipeline failures. Almost everything in data engineering is tables going in and tables coming out, even when the storage underneath is files.",
   "example": "Read across order 101 and you get one order's story: 1200, completed. Read down the amount column instead — 1200, missing, 45 — and you can total the completed sales as 1245, while order 102's empty cell shows the shape holding even when a value is absent.",
   "picture": "Think of a notebook page ruled into a grid. Each line is one order. Each vertical column answers one question: which order, how much, what status. Read across for one order's story; read down for one fact across all orders.",
   "code": "orders = [\n    # order_id  amount  status      <- columns\n    (101,       1200,   \"completed\"),  # <- row\n    (102,       None,   \"pending\"),    # <- row\n    (103,       45,     \"completed\"),  # <- row\n]\n\namounts = [row[1] for row in orders]\nprint(amounts)   # one column, read downwards",
   "codeTitle": "table_row_column.py",
   "exercise": "Draw the orders table on paper. Circle one row, underline one column, and write the question each one answers. Then add a fourth order of your own — what must you fill in to keep the shape?",
   "interviewQ": "What is the difference between a row and a column, and why does the distinction matter?",
   "interviewA": "A row is one recorded event; a column is one attribute across all events. It matters because storage and query engines are built around it — row stores fetch whole records fast, columnar formats like Parquet read single columns fast. Choosing wrong shows up directly in cost and speed.",
   "notice": [
    "Order 101 is one row; amount is one column.",
    "Reading down the amount column answers a different question than reading across order 101.",
    "Order 102's empty cell sits in the amount column — the shape holds even when a value is missing."
   ],
   "teachBack": [
    "Point at order 101: which part is the row, which part is a column?",
    "Why does a shared shape make a table queryable?",
    "What is a column type, and what breaks when it is violated?"
   ],
   "videoVisual": "A dark-glass table assembles cell by cell. One row glows and slides out — order 101's story — then returns. The amount column glows top to bottom, with order 102's empty cell pulsing amber.",
   "diagram": {
    "title": "See it first",
    "caption": "A table is rows of events sharing the same columns of facts.",
    "kind": "flow",
    "nodes": [
     "Order 101 is one row; amount is one column",
     "Reading down the amount column answers a different question than",
     "Order 102's empty cell sits in the amount column — the shape hol"
    ]
   }
  },
  "pyspark-2": {
   "idea": "The driver plans and coordinates; executors do the actual data work.",
   "explanation": "In Spark the driver plans and the executors work: the driver is the program you write, which reads your PySpark code, builds an execution plan and schedules tasks, while holding almost no data itself. Executors are worker processes on the cluster machines, each processing its own partitions of the data in parallel — filtering, counting and transforming where the data already sits. Spark is also lazy, so writing a filter only records the plan; nothing runs until an action like count() asks for a result, and only that small result travels back to the driver. If an executor dies, the driver simply reassigns its partitions elsewhere, which is Spark's fault tolerance in one sentence.",
   "example": "Suppose order 101 sits on one executor and orders 102 and 103 on another, and you ask how many orders are completed. Each executor counts its own slice — one completed on the first, one on the second — and only the tiny answer, 2, returns to the driver; collecting all the rows back instead is the classic beginner accident that crashes the driver at scale.",
   "picture": "A restaurant kitchen. The head chef reads the orders, plans who cooks what, and plates the final dish — but does not chop every onion. The cooks each handle their station. In Spark, the driver is the head chef; executors are the cooks.",
   "code": "from pyspark.sql import SparkSession\nfrom pyspark.sql.functions import col\n\nspark = SparkSession.builder.appName(\"driver-executors\").getOrCreate()\norders = spark.read.csv(\"orders.csv\", header=True)\n\ncompleted = orders.filter(col(\"status\") == \"completed\")  # plan only\n\nprint(completed.count())  # action: executors now do the work",
   "codeTitle": "driver_executors.py",
   "exercise": "In the code above, mark which lines run on the driver and which describe work for executors. Then predict: what happens if you replace count() with collect() on a billion-row table?",
   "interviewQ": "Explain the driver and executors in Spark. What happens if an executor fails?",
   "interviewA": "The driver runs the application, builds the execution plan and schedules tasks; executors run those tasks on data partitions and store cached data. If an executor fails, the driver reschedules its tasks on surviving executors and recomputes lost partitions from lineage, so the job continues.",
   "notice": [
    "The driver coordinates; it does not process every order itself.",
    "Each executor works on its own partition, in parallel.",
    "Only the small final result returns to the driver."
   ],
   "teachBack": [
    "What is the driver's job, and what is an executor's job?",
    "Why does filter() not run immediately?",
    "Why can collect() crash a job that count() survives?"
   ],
   "videoVisual": "One calm driver orb at the top sends three glowing partitions down to executor orbs below. Each executor lights up as it works on its orders; small result sparks travel back up and merge into a single number at the driver.",
   "diagram": {
    "title": "See it first",
    "caption": "The driver plans and coordinates; executors do the actual data work.",
    "kind": "flow",
    "nodes": [
     "The driver coordinates; it does not process every order itself",
     "Each executor works on its own partition, in parallel",
     "Only the small final result returns to the driver"
    ]
   }
  },
  "concepts-3": {
   "idea": "CSV, JSON and Parquet can hold the same orders — but they store them very differently.",
   "explanation": "CSV, JSON and Parquet can hold exactly the same orders, but they store them very differently, and that shape decides speed, size and flexibility. CSV is plain text, one row per line, readable by every tool on Earth, yet it stores no types and reading one column means reading every line. JSON labels every value and allows nesting, which is why APIs speak it, but those repeated labels make it verbose for analytics. Parquet is binary and columnar — all amounts stored together, compressed, with the schema embedded in the file — so a query that needs only the amount column reads only that slice, often ten times less data off disk.",
   "example": "Save orders 101, 102 and 103 in all three formats and ask for the total amount: the CSV and JSON readers scan every value including statuses they do not need, while the Parquet reader opens only the amounts — 1200 and 45, with 102 missing — and answers from that one column alone.",
   "picture": "The same shopping list written three ways: a plain notebook page anyone can read, a set of labelled sticky notes, and a compressed filing cabinet only a machine opens. Same facts, different trade-offs.",
   "code": "import pandas as pd\n\norders = pd.DataFrame([\n    {\"order_id\": 101, \"amount\": 1200, \"status\": \"completed\"},\n    {\"order_id\": 102, \"amount\": None, \"status\": \"pending\"},\n    {\"order_id\": 103, \"amount\": 45,   \"status\": \"completed\"},\n])\n\norders.to_csv(\"orders.csv\", index=False)      # plain text\norders.to_json(\"orders.json\", orient=\"records\")  # labelled text\norders.to_parquet(\"orders.parquet\")           # columnar, compressed",
   "codeTitle": "file_formats.py",
   "exercise": "Save the three orders in all three formats and compare file sizes. Then open the CSV and JSON in a text editor — which one could you fix by hand, and which one would you never touch?",
   "interviewQ": "CSV vs JSON vs Parquet — when do you use each?",
   "interviewA": "CSV for simple, small, human-exchangeable data; JSON for APIs and nested or evolving structures; Parquet for analytical workloads, because columnar storage with compression and embedded schema means queries read only the columns they need, which cuts scan cost dramatically at scale.",
   "notice": [
    "Same three orders, three file shapes.",
    "In CSV and JSON the labels and commas repeat; Parquet stores each column once, together.",
    "The Parquet file is smaller, and a query opens only the columns it needs."
   ],
   "teachBack": [
    "What does CSV not store that Parquet does?",
    "Why is JSON natural for APIs but wasteful for analytics?",
    "A query needs only the amount column — why is Parquet faster?"
   ],
   "videoVisual": "The same three order rows fold into three glowing file shapes side by side: a plain text page, labelled nested cards, and a compact columnar block. A query beam touches only the amount column of the Parquet block, which lights up alone while the others scan fully.",
   "diagram": {
    "title": "See it first",
    "caption": "CSV, JSON and Parquet can hold the same orders — but they store them very differently.",
    "kind": "flow",
    "nodes": [
     "Same three orders, three file shapes",
     "In CSV and JSON the labels and commas repeat; Parquet stores eac",
     "The Parquet file is smaller, and a query opens only the columns "
    ]
   }
  },
  "concepts-7": {
   "idea": "ETL moves data from where it is born to where it is useful: extract, transform, load.",
   "explanation": "ETL is how data travels from where it is born to where it is useful, in three moves: extract reads it from the source exactly as it is, transform cleans and shapes it, and load writes the result somewhere it will be used. Extraction does not judge, transformation does the real work — dropping or flagging incomplete rows, fixing types, computing what is needed — and loading makes a promise that whatever lands in the destination can be trusted. Because cleaning happens before loading, the destination only ever holds clean data, which is the classic ETL choice; the next question is when the opposite order, ELT, wins. Every pipeline you will ever build is this shape with more steps.",
   "example": "The three orders arrive raw, and order 102 is pending with its amount missing. During transform it is removed, so only orders 101 (1200) and 103 (45) are loaded into the destination table — anyone reading that table can sum the amounts and trust the answer, 1245.",
   "picture": "A kitchen again, but for data. Ingredients arrive messy from the market — that is extraction. You wash, chop and season — transformation. You plate the dish where guests can eat it — loading. Nobody serves raw market bags at the table.",
   "code": "orders = [                                   # extract\n    {\"order_id\": 101, \"amount\": 1200, \"status\": \"completed\"},\n    {\"order_id\": 102, \"amount\": None, \"status\": \"pending\"},\n    {\"order_id\": 103, \"amount\": 45,   \"status\": \"completed\"},\n]\n\ncompleted = [o for o in orders               # transform\n             if o[\"status\"] == \"completed\"]\n\nfor order in completed:                      # load\n    print(\"loaded:\", order)",
   "codeTitle": "etl.py",
   "exercise": "Add a fourth order, 104, completed but with amount as the text '300'. Which ETL step should catch that, and what should it do — convert it, drop it, or flag it? Defend your choice in two sentences.",
   "interviewQ": "Walk me through an ETL pipeline you have built.",
   "interviewA": "Name the source and extraction pattern, the transformations that mattered (cleaning, deduplication, type enforcement, business rules), and the load target with its guarantees. Seniors add the operational layer unprompted: scheduling, idempotency, data-quality checks and what happens when a run fails at 2 a.m.",
   "notice": [
    "Order 102 was pending, so it got removed during transform.",
    "Extract changes nothing; transform changes everything.",
    "Only orders 101 and 103 reach the destination."
   ],
   "teachBack": [
    "What happens in each of the three steps?",
    "Why was order 102 removed, and in which step?",
    "What promise does the load step make to whoever reads the destination?"
   ],
   "videoVisual": "The locked template video: VS Code types the ETL code slowly, the filter line highlights, then the black animation shows orders 101, 102, 103 flowing through three glowing stages; 102 fades out at transform, and 101 and 103 settle into the destination table.",
   "diagram": {
    "title": "See it first",
    "caption": "ETL moves data from where it is born to where it is useful: extract, transform, load.",
    "kind": "flow",
    "nodes": [
     "Order 102 was pending, so it got removed during transform",
     "Extract changes nothing; transform changes everything",
     "Only orders 101 and 103 reach the destination"
    ]
   }
  },
  "interview-1": {
   "idea": "ETL cleans before loading; ELT loads raw first and cleans inside the warehouse.",
   "explanation": "ETL and ELT use the same three verbs in a different order: ETL extracts, transforms, then loads, so only clean data ever lands in the destination, while ELT extracts, loads the raw data first, and transforms afterwards inside the warehouse or lakehouse, usually with SQL or dbt. ELT became the cloud default because storage got cheap and warehouses got powerful, so keeping the raw copy costs little and buys a lot — you can re-clean differently tomorrow without re-extracting from the source. ETL still wins when sensitive data must be masked before it lands anywhere, or a strict contract must be enforced at the door, so the senior answer is never that one is simply better: it is naming where cleaning should happen, given cost, privacy and how often the rules change.",
   "example": "Order 102, pending with a missing amount, shows the difference: in ETL it is removed during transform and never reaches the table, while in ELT all three orders land raw first and 102 is filtered out inside the warehouse — same clean result of 101 and 103, but the ELT raw copy means a mistake in the cleaning rule can always be fixed and rerun.",
   "picture": "Washing vegetables at the market stall before bringing them home — that is ETL. Bringing the whole bag home and washing in your own kitchen — that is ELT. Same vegetables, same washing, different kitchen.",
   "code": "-- ELT: raw orders already loaded, clean inside\nCREATE TABLE clean_orders AS\nSELECT order_id, amount, status\nFROM raw_orders\nWHERE status = 'completed'   -- order 102 drops out here\n  AND amount IS NOT NULL;\n-- result: 101 (1200), 103 (45)",
   "codeTitle": "etl_vs_elt.sql",
   "exercise": "Take the three orders. Write two sentences: one describing the ETL journey of order 102, one describing its ELT journey. Then decide: if amount contained a customer's email by mistake, which approach would you choose, and why?",
   "interviewQ": "ETL vs ELT — which do you use, and why?",
   "interviewA": "In ETL we transform before loading, so only clean data lands; in ELT we load raw first and transform inside the warehouse. Cloud ELT is the default now because storage is cheap, compute is elastic, and keeping raw data makes reprocessing and auditing easy. I still choose ETL-style transform-first when PII must be masked before landing or a strict contract must be enforced at the door.",
   "notice": [
    "Notice order 102: removed before loading in ETL, after loading in ELT.",
    "ELT keeps the raw copy — mistakes stay recoverable.",
    "Same three verbs. Only the order changes."
   ],
   "teachBack": [
    "In one sentence each: what order do the steps run in ETL and in ELT?",
    "Why did cheap cloud storage make ELT popular?",
    "Give one case where you would still clean before loading."
   ],
   "videoVisual": "Black background. Orders 101, 102, 103 flow down two calm paths. On the left path 102 fades out before a glowing clean table; on the right all three land in a raw layer first and 102 fades inside. Both paths end with the same table: 101 and 103.",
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
   }
  },
  "system-design-1": {
   "idea": "Answer in order: requirements, scale, design, trade-offs — never jump straight to tools.",
   "explanation": "A calm system design answer always moves in the same order — requirements, scale, design, trade-offs — and never jumps straight to tools. First ask who uses this, how fresh the data must be, and what breaks if it is late, because an hourly sales dashboard and a one-second fraud alert are completely different designs. Then put rough numbers on the scale, since honest arithmetic often shows the simple design is the right one, and only then draw the flow from source to serving, naming each box's job in one sentence. Finally, say what your design gives up and how it fails — what happens when a run dies at 2 a.m., how you notice, and how you rerun safely — because that honesty is the senior signal.",
   "example": "Design a sales pipeline for one million orders a day and the number sounds huge, until you divide: it is only about 12 orders a second, so an hourly batch that cleans orders like 101 and 103 and drops pending ones like 102 is plenty. The trade-off you state out loud is freshness: the dashboard is up to an hour stale, in exchange for a design that is cheap, simple and easy to rerun.",
   "picture": "An architect never starts by choosing bricks. First: who lives here, how many rooms, what budget? Then the drawing. Then honest talk about what the drawing gives up. System design interviews reward the same order.",
   "code": "orders_per_day = 1_000_000\n\nper_second = orders_per_day / 86_400\nprint(round(per_second))        # about 12 orders/second\n\n# 12/second is small: an hourly batch is plenty.\n# Design for the real number, not the scary one.",
   "codeTitle": "scale_estimate.py",
   "exercise": "Design, on paper, a daily sales report from orders 101, 102, 103. Write one line for each step: requirements, scale, design, trade-off. Then change one requirement — 'must be live within 5 seconds' — and note which boxes change.",
   "interviewQ": "Design a sales pipeline. Where do you start?",
   "interviewA": "I start with requirements: consumers, freshness, volume, and what correctness means. Then I estimate scale, sketch the flow — ingest to raw storage, transform with quality checks, serve from modelled tables — and walk the trade-offs: batch versus streaming, cost versus freshness, and how failures are detected and safely rerun with idempotent loads.",
   "notice": [
    "Notice the questions come before the boxes.",
    "One million a day is only about 12 a second.",
    "Every choice gives something up — say what."
   ],
   "teachBack": [
    "What are the four steps of a calm design answer, in order?",
    "Why estimate scale before choosing tools?",
    "Name one trade-off in an hourly batch design."
   ],
   "videoVisual": "A dark-glass whiteboard. Four glowing steps light up one by one: requirements, scale, design, trade-offs. Under 'scale', a counter spins from 1,000,000 a day down to about 12 a second, and the design boxes that follow stay calm and small.",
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
   }
  },
  "coding-tasks-1": {
   "idea": "Cleaning a messy CSV means deciding, rule by rule, what each bad value becomes.",
   "explanation": "Cleaning a messy CSV means deciding, rule by rule and in advance, what every bad value becomes — fix it, flag it, or drop the row, but never guess silently. Start by looking before touching: print the first rows, count missing values per column, and list the distinct statuses, because the file is hiding problems like missing amounts, mixed date formats and numbers stored as text. Then apply explicit rules for types, missing values and formats, quarantining rejects into a report the business can inspect instead of deleting them quietly. Finish with proof — rows in versus rows out, and key totals before and after — because cleaning without proof is just hoping.",
   "example": "In our file, order 101's amount arrives as the text '1,200', order 102 has no amount at all and is still pending, and the dates mix 2026-12-01 with 01/12/2026. The rules turn '1,200' into the number 1200, exclude 102 into a counted rejects list rather than vanishing it, and parse both date shapes into one true date — leaving a clean table of 101 and 103, with counts proving nothing else was lost.",
   "picture": "A market bag tipped onto the counter: good vegetables, one bruised, one mystery item with no label. Cleaning is sorting with rules — keep, trim, or throw — decided before you start cooking, not improvised per item.",
   "code": "import pandas as pd\n\norders = pd.read_csv(\"orders_messy.csv\", dtype=str)\nprint(orders.isna().sum())          # look before touching\n\norders[\"amount\"] = (\n    orders[\"amount\"].str.replace(\",\", \"\", regex=False)\n)\norders[\"amount\"] = pd.to_numeric(orders[\"amount\"], errors=\"coerce\")\n\nclean = orders.dropna(subset=[\"amount\"])   # 102 excluded\nprint(len(orders), \"in ->\", len(clean), \"out\")",
   "codeTitle": "clean_messy_csv.py",
   "exercise": "Create a tiny CSV with orders 101, 102, 103 plus one duplicate 101 and one amount written as '45.00 EUR'. Write your cleaning rules in plain words first, then code them. Which rows survive, and what does your rejects list say?",
   "interviewQ": "A CSV arrives messy. Walk me through how you clean it.",
   "interviewA": "I profile first: schema, missing values, distinct values, duplicates. Then I apply explicit rules — enforce types, standardise formats, handle nulls and duplicates by a stated policy — and quarantine rejects instead of dropping them silently. Finally I reconcile: rows in versus out and key totals, so the cleaning is provable.",
   "notice": [
    "Notice '1,200' is text until a rule makes it a number.",
    "Order 102 is excluded and counted — not silently deleted.",
    "Counts in versus out prove nothing vanished."
   ],
   "teachBack": [
    "What do you check before changing anything?",
    "Why flag rejects instead of deleting them quietly?",
    "How do you prove the clean table lost nothing it should keep?"
   ],
   "videoVisual": "A messy glowing CSV grid: '1,200' as text, an empty amount cell for 102, two date shapes. Rule by rule the cells straighten — commas dissolve, dates align, 102 slides into a small rejects tray — leaving a clean dark-glass table with 101 and 103.",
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
   }
  },
  "dsa-2": {
   "idea": "Big O describes how the work grows when the input grows — not how fast one run is.",
   "explanation": "Big O describes how the work grows when the input grows, not how fast one particular run happens to be: it ignores constants, small inputs and hardware, and asks a single question — if the input doubles, what happens to the work? The answer is a shape, from O(1) flat and O(log n) gentle, through O(n) straight, to O(n²) steep, and those curves only separate once the input gets large, which is exactly when production and interviews test you. The container you choose can change the curve entirely, and memory counts too, so the complete answer names both time and space and the trade between them.",
   "example": "Checking order ids [101, 102, 103, 101] for duplicates by comparing every pair is O(n²): double the orders and the pairs quadruple, which quietly kills pipelines at scale. Remembering each id in a hash set instead makes 'have I seen 101 before?' an instant look-up, so one pass catches the repeated 101 — the same problem on a flatter O(n) curve, paid for with a little memory.",
   "picture": "Two ways to find a name in a phone book: read every page from the start, or open the middle and halve each time. With ten names both feel instant. With ten million, one takes all day and the other takes seconds. Big O names that difference.",
   "code": "order_ids = [101, 102, 103, 101]\n\n# O(n^2): compare every pair\nfor i in range(len(order_ids)):\n    for j in range(i + 1, len(order_ids)):\n        if order_ids[i] == order_ids[j]:\n            print(\"duplicate\", order_ids[i])\n\n# O(n): remember what you have seen\nseen = set()\nfor oid in order_ids:\n    if oid in seen:\n        print(\"duplicate\", oid)\n    seen.add(oid)",
   "codeTitle": "big_o.py",
   "exercise": "For input sizes 10, 100 and 1000, compute n and n² side by side. At which size does the pair-checking version stop being acceptable on your laptop? Write the sentence you would say in an interview.",
   "interviewQ": "What is Big O, and why not just time the code?",
   "interviewA": "Big O describes how time or memory grows as input grows, in the worst case, ignoring constants and hardware. Timing one run tells you about that machine and that input size; Big O tells you whether the solution survives ten times the data, which is what production and interviews actually test.",
   "notice": [
    "Notice the curves separate only when the input grows.",
    "Double the input: O(n) doubles, O(n²) quadruples.",
    "A hash set flattens the duplicate check to one pass."
   ],
   "teachBack": [
    "If the input doubles, what happens to O(n) and O(n²) work?",
    "Why does a hash set make duplicate-checking faster?",
    "What does the hash set cost you in return?"
   ],
   "videoVisual": "Black background. Three glowing curves grow from one point as a counter of orders climbs: flat, straight, and steep. The steep O(n²) curve flares amber and exits the frame while the O(n) line stays calm; order 101 appears twice and is caught by a glowing set.",
   "diagram": {
    "caption": "Same machine, bigger input: the curve, not the stopwatch, decides.",
    "kind": "growth",
    "nodes": [
     "Input grows",
     "Work grows",
     "Curve decides"
    ],
    "title": "How work grows"
   }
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
