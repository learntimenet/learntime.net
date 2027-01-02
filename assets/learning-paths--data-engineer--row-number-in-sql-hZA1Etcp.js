import{j as e,t}from"./LoaderHider-Bv2I8lsq.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./LearningPathPage-B5W53wS6.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`data-engineer`,name:`Data Engineering`,description:`A step-by-step data engineer roadmap for beginners: SQL, Python and Linux, data warehouses and star schemas, ETL and ELT pipelines, dbt, Airflow, data quality checks, data lakes, Spark, streaming with Kafka, and interview questions.`,keywords:`data engineer roadmap, how to become a data engineer, learn data engineering, data engineering for beginners, data engineering roadmap, data engineer skills, data engineer learning path, etl pipeline tutorial, airflow for beginners, spark for beginners, dbt tutorial, data engineer interview questions`,level:`Beginner`,added:`2027-01-02`,prerequisites:`Ease with a computer, and patience with error messages. If you have never programmed, take your time on the Python stage: the rest of the path needs it.`,accentClassName:`bg-slate-500`,stages:[{title:`SQL, Your Main Tool`,description:`A data engineer moves data from the apps that create it to the people who use it, and keeps it correct on the way. SQL is the language you will write most, so start there.`,steps:[{id:`sql`,href:`/blog/cheatsheet/sql/`,url:`/learning-paths/data-engineer/sql/`,note:`Read it once to see what SQL can do. Don't learn it by heart: keep it open next to your queries.`,minutes:15,title:`SQL Cheat Sheet`,kind:`Cheat sheet`},{id:`sql-playground`,href:`/playgrounds/sql/`,url:`/learning-paths/data-engineer/sql-playground/`,note:"Query the database of a small shop in your browser. Do every exercise up to `Above average`: filters, groups and joins are in almost every pipeline.",minutes:75,title:`SQL Playground`,kind:`Playground`},{id:`sql-joins-explained`,href:`/blog/databases/sql-joins-explained/`,url:`/learning-paths/data-engineer/sql-joins-explained/`,note:`Put orders, customers and products side by side. A forgotten condition or a filter in the wrong place adds or loses rows, without any error.`,minutes:30,title:`SQL Joins Explained With One Small Example`,kind:`Article`},{id:`row-number-in-sql`,href:`/blog/databases/row-number-in-sql/`,url:`/learning-paths/data-engineer/row-number-in-sql/`,note:`The same order often arrives twice. Number its rows from newest to oldest, keep number 1, and the duplicates are gone.`,minutes:30,title:`ROW_NUMBER in SQL, Explained with Examples`,kind:`Article`},{id:`sql-quiz`,href:`/quiz/sql/`,url:`/learning-paths/data-engineer/sql-quiz/`,note:`A short check before Python. Reread the explanation of each question you miss: most of these mistakes give a wrong number without any error.`,minutes:10,title:`SQL Quiz`,kind:`Quiz`}]},{title:`Python and the Command Line`,description:`Python fetches the files and calls the APIs that SQL can't reach. Your code will run on a Linux server, and your team will review it in Git.`,steps:[{id:`python`,href:`/blog/cheatsheet/python/`,url:`/learning-paths/data-engineer/python/`,note:`Go slowly on dicts, files and exceptions: a pipeline reads records, writes files, and has to survive a bad line.`,minutes:30,title:`Python Cheat Sheet`,kind:`Cheat sheet`},{id:`python-playground`,href:`/playgrounds/python/`,url:`/learning-paths/data-engineer/python-playground/`,note:"Run Python in your browser, with nothing to install. `Remove duplicates`, `Count words` and `Flatten a list` are small versions of real pipeline work.",minutes:60,title:`Python Playground`,kind:`Playground`},{id:`calling-web-apis-from-python-with-requests`,href:`#coming-soon-calling-web-apis-from-python-with-requests`,url:`/learning-paths/data-engineer/calling-web-apis-from-python-with-requests/`,note:`Much of the data you need sits behind an API. Read it page by page, and wait and try again when the server says no.`,minutes:45,title:`Calling Web APIs from Python with requests`,kind:`Coming soon`,comingSoon:!0},{id:`linux-playground`,href:`/playgrounds/linux/`,url:`/learning-paths/data-engineer/linux-playground/`,note:"Do `Search a log`, `Run a script` and `Find the top visitor`. When a job fails at night, the log on the server is where you look first.",minutes:45,title:`Linux Terminal Playground`,kind:`Playground`},{id:`git-playground`,href:`/playgrounds/git/`,url:`/learning-paths/data-engineer/git-playground/`,note:`Queries and pipelines live in Git like any other code. Make a branch, merge it, and learn to undo a commit.`,minutes:45,title:`Git Playground`,kind:`Playground`}]},{title:`Model the Data`,description:`An app's database is made to save one order quickly. A data warehouse is made to add up ten million of them. The tables don't look the same.`,steps:[{id:`sql-vs-nosql`,href:`/blog/databases/sql-vs-nosql/`,url:`/learning-paths/data-engineer/sql-vs-nosql/`,note:`Your sources will be of both kinds. See what each one stores, and why a flexible document is more work for you to load into a table.`,minutes:20,title:`SQL vs NoSQL: How to Choose a Database`,kind:`Article`},{id:`database-indexes-explained`,href:`/blog/databases/database-indexes-explained/`,url:`/learning-paths/data-engineer/database-indexes-explained/`,note:`An index finds a few rows fast, but doesn't help much when a report reads the whole table. That's one reason warehouses store data by column instead.`,minutes:25,title:`Database Indexes Explained`,kind:`Article`},{id:`data-warehouse-data-lake-and-lakehouse-what-s-the-difference`,href:`#coming-soon-data-warehouse-data-lake-and-lakehouse-what-s-the-difference-`,url:`/learning-paths/data-engineer/data-warehouse-data-lake-and-lakehouse-what-s-the-difference/`,note:`Tables ready for reports, raw files kept at low cost, or a mix of both. BigQuery, Snowflake and Databricks will make more sense after this.`,minutes:30,title:`Data Warehouse, Data Lake and Lakehouse: What's the Difference?`,kind:`Coming soon`,comingSoon:!0},{id:`star-schema-explained-facts-dimensions-and-grain`,href:`#coming-soon-star-schema-explained-facts-dimensions-and-grain`,url:`/learning-paths/data-engineer/star-schema-explained-facts-dimensions-and-grain/`,note:`One big table of events, small tables that describe them. Say what one row means before you create the table.`,minutes:45,title:`Star Schema Explained: Facts, Dimensions and Grain`,kind:`Coming soon`,comingSoon:!0}]},{title:`Build Your First Pipeline`,description:`A pipeline is a program that takes data from a source, cleans it and loads it somewhere useful. Build a small one by hand before you learn the big tools.`,steps:[{id:`etl-vs-elt-clean-the-data-before-or-after-loading-it`,href:`#coming-soon-etl-vs-elt-clean-the-data-before-or-after-loading-it-`,url:`/learning-paths/data-engineer/etl-vs-elt-clean-the-data-before-or-after-loading-it/`,note:`With ETL, you clean first and load after. With ELT, you load the raw data and clean it in the warehouse, so you can start again when a rule changes.`,minutes:25,title:`ETL vs ELT: Clean the Data Before or After Loading It?`,kind:`Coming soon`,comingSoon:!0},{id:`docker-playground`,href:`/playgrounds/docker/`,url:`/learning-paths/data-engineer/docker-playground/`,note:"Learn to start tools without installing them on your machine. Do `Files that survive` and `Containers that talk`: a database and the script that fills it need both.",minutes:60,title:`Docker Playground`,kind:`Playground`},{id:`your-first-data-pipeline-from-an-api-to-postgresql-in-python`,href:`#coming-soon-your-first-data-pipeline-from-an-api-to-postgresql-in-python`,url:`/learning-paths/data-engineer/your-first-data-pipeline-from-an-api-to-postgresql-in-python/`,note:`Fetch the weather of a few cities each day, clean it, and save it in a table. Small, but it has every part of a real pipeline.`,minutes:120,title:`Your First Data Pipeline: From an API to PostgreSQL in Python`,kind:`Coming soon`,comingSoon:!0},{id:`idempotent-order-api`,href:`/blog/system-design/idempotent-order-api/`,url:`/learning-paths/data-engineer/idempotent-order-api/`,note:`A failed job gets run again, and its rows must not be added twice. The article is about orders, but the idea is the same: a unique key that makes a second try harmless.`,minutes:40,title:`Design an Order API That Saves Once and Emails Once`,kind:`Article`}]},{title:`Run It Every Day`,description:`A script that works once is easy. The job is to make it work every morning, and to know before everyone else when it doesn't.`,steps:[{id:`dbt-for-beginners-models-tests-and-documentation`,href:`#coming-soon-dbt-for-beginners-models-tests-and-documentation`,url:`/learning-paths/data-engineer/dbt-for-beginners-models-tests-and-documentation/`,note:"Write each table as a `SELECT` in a file. dbt works out the order, builds the tables and runs your tests on them.",minutes:60,title:`dbt for Beginners: Models, Tests and Documentation`,kind:`Coming soon`,comingSoon:!0},{id:`apache-airflow-for-beginners-dags-retries-and-backfills`,href:`#coming-soon-apache-airflow-for-beginners-dags-retries-and-backfills`,url:`/learning-paths/data-engineer/apache-airflow-for-beginners-dags-retries-and-backfills/`,note:`Airflow starts each task when the ones before it are done, tries again after a failure, and can run last week's days again.`,minutes:90,title:`Apache Airflow for Beginners: DAGs, Retries and Backfills`,kind:`Coming soon`,comingSoon:!0},{id:`aws-step-functions-explained`,href:`/blog/aws/aws-step-functions-explained/`,url:`/learning-paths/data-engineer/aws-step-functions-explained/`,note:"AWS has its own service for this job. Read the parts on `Retry` and `Catch`: what to do when a step fails is the same question in every tool.",minutes:20,title:`AWS Step Functions Explained: Orchestrating Lambda Workflows`,kind:`Article`},{id:`data-quality-checks-freshness-row-counts-duplicates-and-nulls`,href:`#coming-soon-data-quality-checks-freshness-row-counts-duplicates-and-nulls`,url:`/learning-paths/data-engineer/data-quality-checks-freshness-row-counts-duplicates-and-nulls/`,note:`A pipeline can finish without an error and load an empty table. Four simple checks catch most of these silent failures.`,minutes:40,title:`Data Quality Checks: Freshness, Row Counts, Duplicates and Nulls`,kind:`Coming soon`,comingSoon:!0},{id:`amazon-cloudwatch-for-developers`,href:`/blog/aws/amazon-cloudwatch-for-developers/`,url:`/learning-paths/data-engineer/amazon-cloudwatch-for-developers/`,note:`Read the parts on logs, metrics and alarms. An alarm that fires when no new rows came in is worth more than a page of charts nobody opens.`,minutes:25,title:`Amazon CloudWatch for Developers: Structured Logs, Custom Metrics and Alarms`,kind:`Article`}]},{title:`Files in the Cloud, and Spark`,description:`When the data no longer fits on one machine, you store it as files in the cloud and share the work between many computers.`,steps:[{id:`amazon-s3-for-developers`,href:`/blog/aws/amazon-s3-for-developers/`,url:`/learning-paths/data-engineer/amazon-s3-for-developers/`,note:`Many data lakes are files in S3, or in its equivalent at Google or Microsoft. Read the part on keys, which name your files, and the one on storage classes, which change what you pay.`,minutes:25,title:`Amazon S3 for Developers: Uploads, Presigned URLs and Events`,kind:`Article`},{id:`parquet-vs-csv-columns-compression-and-partitions`,href:`#coming-soon-parquet-vs-csv-columns-compression-and-partitions`,url:`/learning-paths/data-engineer/parquet-vs-csv-columns-compression-and-partitions/`,note:`The same data, in a smaller file that is faster to query. Learn to choose the partition column, and to avoid thousands of tiny files.`,minutes:35,title:`Parquet vs CSV: Columns, Compression and Partitions`,kind:`Coming soon`,comingSoon:!0},{id:`aws-search-and-analytics-for-developers`,href:`/blog/aws/aws-search-and-analytics-for-developers/`,url:`/learning-paths/data-engineer/aws-search-and-analytics-for-developers/`,note:`Read the part on Athena: it runs SQL directly on files, and you pay for the data it reads. Google's BigQuery can charge the same way.`,minutes:20,title:`Athena, OpenSearch, Aurora and Amazon Quick: Search and Analytics for Developers`,kind:`Article`},{id:`apache-spark-for-beginners-dataframes-partitions-and-shuffles`,href:`#coming-soon-apache-spark-for-beginners-dataframes-partitions-and-shuffles`,url:`/learning-paths/data-engineer/apache-spark-for-beginners-dataframes-partitions-and-shuffles/`,note:`Spark cuts a big job into pieces and gives them to many machines. Learn what makes it slow: moving rows from one machine to another.`,minutes:90,title:`Apache Spark for Beginners: DataFrames, Partitions and Shuffles`,kind:`Coming soon`,comingSoon:!0}]},{title:`Data That Never Stops`,description:`Most reports are fine with yesterday's data. For a fraud alert or a live map, you handle each event as it arrives. This is called streaming.`,steps:[{id:`message-queues-explained`,href:`/blog/architecture/message-queues-explained/`,url:`/learning-paths/data-engineer/message-queues-explained/`,note:`Start with the difference between a queue and a stream. A stream keeps its events, so you can read them again after you fix a bug.`,minutes:25,title:`Message Queues and Event Streaming Explained`,kind:`Article`},{id:`range-partitioning-vs-consistent-hashing`,href:`/blog/databases/range-partitioning-vs-consistent-hashing/`,url:`/learning-paths/data-engineer/range-partitioning-vs-consistent-hashing/`,note:`A stream is split into partitions, and so is a Spark job. See how one popular key can overload one machine while the others wait.`,minutes:40,title:`Range Partitioning vs Consistent Hashing`,kind:`Article`},{id:`kafka-quiz`,href:`/quiz/kafka/`,url:`/learning-paths/data-engineer/kafka-quiz/`,note:`Kafka is the streaming tool you will see most in job ads. Order, keys, offsets and consumer groups: look up each answer you didn't know.`,minutes:10,title:`Kafka Quiz`,kind:`Quiz`},{id:`kinesis-data-streams-and-firehose`,href:`/blog/aws/kinesis-data-streams-and-firehose/`,url:`/learning-paths/data-engineer/kinesis-data-streams-and-firehose/`,note:`The same ideas in an AWS service. Look at Firehose: it writes a stream to S3 files for you, and often that's all you need.`,minutes:20,title:`Kinesis Data Streams and Firehose: Streaming Data on AWS`,kind:`Article`}]},{title:`Get Ready for Interviews`,description:`Expect SQL to write live, some Python, and a pipeline to design on a whiteboard. Put your own small pipeline online: it gives you a real story to tell.`,steps:[{id:`data-engineer-interview-questions`,href:`/interview/data-engineer/`,url:`/learning-paths/data-engineer/data-engineer-interview-questions/`,note:`Start here. It also explains the topics marked as coming soon above: star schemas, late data, Parquet, Spark, Airflow and dbt.`,minutes:90,title:`Data engineer interview questions`,kind:`Interview questions`},{id:`sql-interview-questions`,href:`/interview/sql/`,url:`/learning-paths/data-engineer/sql-interview-questions/`,note:`Write each query yourself before you open the answer. For this job, the SQL exercise is often the first one.`,minutes:60,title:`SQL interview questions`,kind:`Interview questions`},{id:`python-interview-questions`,href:`/interview/python/`,url:`/learning-paths/data-engineer/python-interview-questions/`,note:`Do the junior questions first, then the mid-level ones. Generators are worth extra time: they read a huge file without filling the memory.`,minutes:60,title:`Python interview questions`,kind:`Interview questions`},{id:`kafka-interview-questions`,href:`/interview/kafka/`,url:`/learning-paths/data-engineer/kafka-interview-questions/`,note:`Worth it if the job ad talks about streaming or real-time data. If not, leave it for later.`,minutes:45,title:`Kafka and messaging interview questions`,kind:`Interview questions`},{id:`how-to-approach-a-system-design-interview`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,url:`/learning-paths/data-engineer/how-to-approach-a-system-design-interview/`,note:`You may be asked to design a pipeline from a blank page. Use the same method: ask about volume and delay first, then draw.`,minutes:30,title:`How to Approach a System Design Interview`,kind:`Article`}]}]},stepId:`row-number-in-sql`,html:`<p>You want the two most expensive products of each category, the last order of each customer, or one row out of every group of duplicates. <code>GROUP BY</code> can&#39;t do it: it squashes each group into a single row and loses the other columns. <code>ROW_NUMBER()</code> keeps every row and gives it a number inside its group: 1, 2, 3, and back to 1 for the next group. Then you keep the rows you want by their number.</p>
<p><code>ROW_NUMBER()</code> is a window function: it looks at a set of rows around the current one, the &quot;window&quot;, without merging them. It works in PostgreSQL 8.4 and later, MySQL 8.0 and later, MariaDB 10.2 and later, SQLite 3.25 and later, SQL Server and Oracle.</p>
<h2 id="the-example-database">The Example Database</h2>
<p>Every example uses the small online shop of the <a href="/playgrounds/sql/">SQL playground</a>: <code>products</code> (with a <code>category</code> and a <code>price</code>), <code>customers</code> and <code>orders</code>. Each query has a link that opens it there, so you can run it and change it.</p>
<h2 id="the-syntax">The Syntax</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> column_a   </span><span style="color:#6E7781;--shiki-dark:#8B949E">-- optional: start over at 1 for each value</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> column_b       </span><span style="color:#6E7781;--shiki-dark:#8B949E">-- which row gets 1, then 2, then 3</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The parentheses after <code>ROW_NUMBER</code> stay empty. Everything happens in <code>OVER (…)</code>, which describes the window. Start with the simplest case, products numbered from the most expensive:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">       ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> products;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><a href="/playgrounds/sql/#query=SELECT%20name%2C%20price%2C%0A%20%20%20%20%20%20%20ROW_NUMBER%28%29%20OVER%20%28ORDER%20BY%20price%20DESC%29%20AS%20rn%0AFROM%20products%3B">Run it in the SQL playground</a></p>
<div data-table-scroll><table>
<thead>
<tr>
<th>name</th>
<th>price</th>
<th>rn</th>
</tr>
</thead>
<tbody><tr>
<td>Ergonomic chair</td>
<td>249</td>
<td>1</td>
</tr>
<tr>
<td>27-inch monitor</td>
<td>219</td>
<td>2</td>
</tr>
<tr>
<td>Mechanical keyboard</td>
<td>89.9</td>
<td>3</td>
</tr>
<tr>
<td>Desk lamp</td>
<td>45</td>
<td>4</td>
</tr>
<tr>
<td>The Pragmatic Programmer</td>
<td>40</td>
<td>5</td>
</tr>
<tr>
<td>Clean Code</td>
<td>35</td>
<td>6</td>
</tr>
<tr>
<td>Wireless mouse</td>
<td>24.5</td>
<td>7</td>
</tr>
<tr>
<td>SQL in 10 Minutes</td>
<td>20</td>
<td>8</td>
</tr>
</tbody></table>
</div>
<p>PostgreSQL, MySQL and SQLite accept <code>OVER ()</code> with no <code>ORDER BY</code>, but the numbers then follow whatever order the rows come in, which can change from one run to the next. SQL Server and Oracle refuse <code>ROW_NUMBER</code> without an <code>ORDER BY</code>. Always give one.</p>
<h2 id="start-over-for-each-group">Start Over for Each Group</h2>
<p><code>PARTITION BY</code> splits the rows into groups, the partitions, and the numbering starts over at 1 in each one. Here, products are numbered by price inside their category:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">       ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">         PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">         ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">       ) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> products;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><a href="/playgrounds/sql/#query=SELECT%20category%2C%20name%2C%20price%2C%0A%20%20%20%20%20%20%20ROW_NUMBER%28%29%20OVER%20%28%0A%20%20%20%20%20%20%20%20%20PARTITION%20BY%20category%0A%20%20%20%20%20%20%20%20%20ORDER%20BY%20price%20DESC%0A%20%20%20%20%20%20%20%29%20AS%20rn%0AFROM%20products%3B">Run it in the SQL playground</a></p>
<div data-table-scroll><table>
<thead>
<tr>
<th>category</th>
<th>name</th>
<th>price</th>
<th>rn</th>
</tr>
</thead>
<tbody><tr>
<td>Books</td>
<td>The Pragmatic Programmer</td>
<td>40</td>
<td>1</td>
</tr>
<tr>
<td>Books</td>
<td>Clean Code</td>
<td>35</td>
<td>2</td>
</tr>
<tr>
<td>Books</td>
<td>SQL in 10 Minutes</td>
<td>20</td>
<td>3</td>
</tr>
<tr>
<td>Electronics</td>
<td>27-inch monitor</td>
<td>219</td>
<td>1</td>
</tr>
<tr>
<td>Electronics</td>
<td>Mechanical keyboard</td>
<td>89.9</td>
<td>2</td>
</tr>
<tr>
<td>Electronics</td>
<td>Wireless mouse</td>
<td>24.5</td>
<td>3</td>
</tr>
<tr>
<td>Home office</td>
<td>Ergonomic chair</td>
<td>249</td>
<td>1</td>
</tr>
<tr>
<td>Home office</td>
<td>Desk lamp</td>
<td>45</td>
<td>2</td>
</tr>
</tbody></table>
</div>
<p>You can partition by several columns, like <code>PARTITION BY customer_id, status</code>, and sort by several, like <code>ORDER BY ordered_on DESC, id DESC</code>.</p>
<p>The <code>ORDER BY</code> inside <code>OVER</code> only decides the numbers. It doesn&#39;t sort the result: add an <code>ORDER BY</code> at the end of the query for that. The rows above happen to come out grouped, but don&#39;t count on it.</p>
<h2 id="row-number-rank-and-dense-rank">ROW_NUMBER, RANK and DENSE_RANK</h2>
<p>The three functions number rows the same way until two rows tie. Here, customers are numbered by how many orders they placed. Ben and Chloé both have 2 orders; Diego, Emma and Farid have 1. (The columns aren&#39;t called <code>rank</code> or <code>row_number</code>: those are reserved words in MySQL 8.)</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> customers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">       COUNT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> orders,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">       ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> COUNT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">customers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> row_num,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">       RANK</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()       </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> COUNT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rank_num,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">       DENSE_RANK</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> COUNT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> dense_num</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> customers</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">LEFT JOIN</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> orders </span><span style="color:#CF222E;--shiki-dark:#FF7B72">ON</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">customer_id</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> customers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">GROUP BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> customers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">customers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">name</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> row_num;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><a href="/playgrounds/sql/#query=SELECT%20customers.name%2C%0A%20%20%20%20%20%20%20COUNT%28orders.id%29%20AS%20orders%2C%0A%20%20%20%20%20%20%20ROW_NUMBER%28%29%20OVER%20%28ORDER%20BY%20COUNT%28orders.id%29%20DESC%2C%20customers.name%29%20AS%20row_num%2C%0A%20%20%20%20%20%20%20RANK%28%29%20%20%20%20%20%20%20OVER%20%28ORDER%20BY%20COUNT%28orders.id%29%20DESC%29%20AS%20rank_num%2C%0A%20%20%20%20%20%20%20DENSE_RANK%28%29%20OVER%20%28ORDER%20BY%20COUNT%28orders.id%29%20DESC%29%20AS%20dense_num%0AFROM%20customers%0ALEFT%20JOIN%20orders%20ON%20orders.customer_id%20%3D%20customers.id%0AGROUP%20BY%20customers.id%2C%20customers.name%0AORDER%20BY%20row_num%3B">Run it in the SQL playground</a></p>
<div data-table-scroll><table>
<thead>
<tr>
<th>name</th>
<th>orders</th>
<th>row_num</th>
<th>rank_num</th>
<th>dense_num</th>
</tr>
</thead>
<tbody><tr>
<td>Alice Martin</td>
<td>3</td>
<td>1</td>
<td>1</td>
<td>1</td>
</tr>
<tr>
<td>Ben Carter</td>
<td>2</td>
<td>2</td>
<td>2</td>
<td>2</td>
</tr>
<tr>
<td>Chloé Dubois</td>
<td>2</td>
<td>3</td>
<td>2</td>
<td>2</td>
</tr>
<tr>
<td>Diego Ramos</td>
<td>1</td>
<td>4</td>
<td>4</td>
<td>3</td>
</tr>
<tr>
<td>Emma Schmidt</td>
<td>1</td>
<td>5</td>
<td>4</td>
<td>3</td>
</tr>
<tr>
<td>Farid Haddad</td>
<td>1</td>
<td>6</td>
<td>4</td>
<td>3</td>
</tr>
<tr>
<td>Grace Lee</td>
<td>0</td>
<td>7</td>
<td>7</td>
<td>4</td>
</tr>
<tr>
<td>Hugo Rossi</td>
<td>0</td>
<td>8</td>
<td>7</td>
<td>4</td>
</tr>
</tbody></table>
</div>
<ul>
<li><code>ROW_NUMBER()</code> never repeats a number: each row gets its own, even on a tie. Which tied row comes first depends on the rest of the <code>ORDER BY</code>, here the name.</li>
<li><code>RANK()</code> gives tied rows the same number, then skips: 2, 2, then 4. Like a race where two runners share second place and nobody is third.</li>
<li><code>DENSE_RANK()</code> gives tied rows the same number without skipping: 2, 2, then 3.</li>
</ul>
<p>Use <code>ROW_NUMBER()</code> when you need exactly one row per position, like &quot;the latest order&quot;. Use <code>RANK()</code> or <code>DENSE_RANK()</code> when ties should share a place, like &quot;every product in the top 3 prices, ties included&quot;.</p>
<h2 id="filter-on-the-number">Filter on the Number</h2>
<p>The first idea that comes to mind doesn&#39;t work:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">       ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category </span><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> products</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The database fails with an error like <code>column &quot;rn&quot; does not exist</code>. The reason is the order in which SQL runs a query: <code>FROM</code>, then <code>WHERE</code>, <code>GROUP BY</code> and <code>HAVING</code>, then window functions, then <code>ORDER BY</code> and <code>LIMIT</code>. When <code>WHERE</code> runs, <code>rn</code> doesn&#39;t exist yet.</p>
<p>So compute the number in a subquery, and filter outside it. Here are the two most expensive products of each category:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">         ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">           PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">           ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">         ) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> products</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">) ranked</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category, rn;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><a href="/playgrounds/sql/#query=SELECT%20category%2C%20name%2C%20price%0AFROM%20%28%0A%20%20SELECT%20category%2C%20name%2C%20price%2C%0A%20%20%20%20%20%20%20%20%20ROW_NUMBER%28%29%20OVER%20%28%0A%20%20%20%20%20%20%20%20%20%20%20PARTITION%20BY%20category%0A%20%20%20%20%20%20%20%20%20%20%20ORDER%20BY%20price%20DESC%0A%20%20%20%20%20%20%20%20%20%29%20AS%20rn%0A%20%20FROM%20products%0A%29%20ranked%0AWHERE%20rn%20%3C%3D%202%0AORDER%20BY%20category%2C%20rn%3B">Run it in the SQL playground</a></p>
<div data-table-scroll><table>
<thead>
<tr>
<th>category</th>
<th>name</th>
<th>price</th>
</tr>
</thead>
<tbody><tr>
<td>Books</td>
<td>The Pragmatic Programmer</td>
<td>40</td>
</tr>
<tr>
<td>Books</td>
<td>Clean Code</td>
<td>35</td>
</tr>
<tr>
<td>Electronics</td>
<td>27-inch monitor</td>
<td>219</td>
</tr>
<tr>
<td>Electronics</td>
<td>Mechanical keyboard</td>
<td>89.9</td>
</tr>
<tr>
<td>Home office</td>
<td>Ergonomic chair</td>
<td>249</td>
</tr>
<tr>
<td>Home office</td>
<td>Desk lamp</td>
<td>45</td>
</tr>
</tbody></table>
</div>
<p>A common table expression (a <code>WITH</code> clause, a named subquery) says the same thing and reads top to bottom, which helps once queries grow:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WITH</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ranked </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">         ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">           PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">           ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">         ) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> products</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ranked</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category, rn;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><a href="/playgrounds/sql/#query=WITH%20ranked%20AS%20%28%0A%20%20SELECT%20category%2C%20name%2C%20price%2C%0A%20%20%20%20%20%20%20%20%20ROW_NUMBER%28%29%20OVER%20%28%0A%20%20%20%20%20%20%20%20%20%20%20PARTITION%20BY%20category%0A%20%20%20%20%20%20%20%20%20%20%20ORDER%20BY%20price%20DESC%0A%20%20%20%20%20%20%20%20%20%29%20AS%20rn%0A%20%20FROM%20products%0A%29%0ASELECT%20category%2C%20name%2C%20price%0AFROM%20ranked%0AWHERE%20rn%20%3C%3D%202%0AORDER%20BY%20category%2C%20rn%3B">Run it in the SQL playground</a></p>
<p>Some databases, like Snowflake, BigQuery, Databricks and DuckDB, have a <code>QUALIFY</code> clause: a <code>WHERE</code> for window functions, so no subquery is needed. PostgreSQL, MySQL, SQL Server and SQLite don&#39;t have it.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> products</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">QUALIFY </span><span style="color:#0550AE;--shiki-dark:#79C0FF">ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> category </span><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 2</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="the-latest-row-of-each-group">The Latest Row of Each Group</h2>
<p>This is the most common use of <code>ROW_NUMBER()</code>: the latest order of each customer, the current price of each product, the last login of each user. Number the rows of each group from the newest, and keep number 1:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WITH</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ranked </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  SELECT</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> customers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">ordered_on</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">status</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">         ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">           PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">customer_id</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">           ORDER BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">ordered_on</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> DESC</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">         ) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> orders</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  JOIN</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> customers </span><span style="color:#CF222E;--shiki-dark:#FF7B72">ON</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> customers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">customer_id</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, ordered_on, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">status</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ranked</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ordered_on </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><a href="/playgrounds/sql/#query=WITH%20ranked%20AS%20%28%0A%20%20SELECT%20customers.name%2C%20orders.ordered_on%2C%20orders.status%2C%0A%20%20%20%20%20%20%20%20%20ROW_NUMBER%28%29%20OVER%20%28%0A%20%20%20%20%20%20%20%20%20%20%20PARTITION%20BY%20orders.customer_id%0A%20%20%20%20%20%20%20%20%20%20%20ORDER%20BY%20orders.ordered_on%20DESC%2C%20orders.id%20DESC%0A%20%20%20%20%20%20%20%20%20%29%20AS%20rn%0A%20%20FROM%20orders%0A%20%20JOIN%20customers%20ON%20customers.id%20%3D%20orders.customer_id%0A%29%0ASELECT%20name%2C%20ordered_on%2C%20status%0AFROM%20ranked%0AWHERE%20rn%20%3D%201%0AORDER%20BY%20ordered_on%20DESC%3B">Run it in the SQL playground</a></p>
<div data-table-scroll><table>
<thead>
<tr>
<th>name</th>
<th>ordered_on</th>
<th>status</th>
</tr>
</thead>
<tbody><tr>
<td>Alice Martin</td>
<td>2025-06-12</td>
<td>shipped</td>
</tr>
<tr>
<td>Chloé Dubois</td>
<td>2025-06-01</td>
<td>pending</td>
</tr>
<tr>
<td>Ben Carter</td>
<td>2025-05-20</td>
<td>pending</td>
</tr>
<tr>
<td>Farid Haddad</td>
<td>2025-05-05</td>
<td>shipped</td>
</tr>
<tr>
<td>Emma Schmidt</td>
<td>2025-04-18</td>
<td>cancelled</td>
</tr>
<tr>
<td>Diego Ramos</td>
<td>2025-04-10</td>
<td>delivered</td>
</tr>
</tbody></table>
</div>
<p>Customers without orders don&#39;t appear, because the query starts from <code>orders</code>. The <code>orders.id DESC</code> after the date breaks ties: if a customer placed two orders on the same day, the one with the bigger id counts as the latest, every time you run the query. Keeping <code>rn &gt; 1</code> instead gives every older order; that&#39;s how you <a href="/blog/databases/delete-old-documents-keep-latest-per-type/">delete old rows and keep the latest of each type</a>.</p>
<h2 id="number-the-rows-of-each-group">Number the Rows of Each Group</h2>
<p>Sometimes the number itself is what you want: &quot;this is Alice&#39;s 3rd order&quot;. Sort from the oldest and show the number:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> customers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">ordered_on</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">       ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">         PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">customer_id</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">         ORDER BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">ordered_on</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">       ) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> order_number</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> orders</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">JOIN</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> customers </span><span style="color:#CF222E;--shiki-dark:#FF7B72">ON</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> customers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">id</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> orders</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">customer_id</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> customers</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, order_number;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><a href="/playgrounds/sql/#query=SELECT%20customers.name%2C%20orders.ordered_on%2C%0A%20%20%20%20%20%20%20ROW_NUMBER%28%29%20OVER%20%28%0A%20%20%20%20%20%20%20%20%20PARTITION%20BY%20orders.customer_id%0A%20%20%20%20%20%20%20%20%20ORDER%20BY%20orders.ordered_on%0A%20%20%20%20%20%20%20%29%20AS%20order_number%0AFROM%20orders%0AJOIN%20customers%20ON%20customers.id%20%3D%20orders.customer_id%0AORDER%20BY%20customers.name%2C%20order_number%3B">Run it in the SQL playground</a></p>
<div data-table-scroll><table>
<thead>
<tr>
<th>name</th>
<th>ordered_on</th>
<th>order_number</th>
</tr>
</thead>
<tbody><tr>
<td>Alice Martin</td>
<td>2025-03-01</td>
<td>1</td>
</tr>
<tr>
<td>Alice Martin</td>
<td>2025-03-15</td>
<td>2</td>
</tr>
<tr>
<td>Alice Martin</td>
<td>2025-06-12</td>
<td>3</td>
</tr>
<tr>
<td>Ben Carter</td>
<td>2025-03-04</td>
<td>1</td>
</tr>
<tr>
<td>Ben Carter</td>
<td>2025-05-20</td>
<td>2</td>
</tr>
<tr>
<td>Chloé Dubois</td>
<td>2025-04-02</td>
<td>1</td>
</tr>
<tr>
<td>Chloé Dubois</td>
<td>2025-06-01</td>
<td>2</td>
</tr>
<tr>
<td>Diego Ramos</td>
<td>2025-04-10</td>
<td>1</td>
</tr>
<tr>
<td>Emma Schmidt</td>
<td>2025-04-18</td>
<td>1</td>
</tr>
<tr>
<td>Farid Haddad</td>
<td>2025-05-05</td>
<td>1</td>
</tr>
</tbody></table>
</div>
<p>With <code>WHERE order_number = 1</code> around it, you get each customer&#39;s first order: handy to count new customers per month.</p>
<h2 id="remove-duplicates">Remove Duplicates</h2>
<p>Say a <code>subscribers</code> table (<code>id</code>, <code>email</code>, <code>created_at</code>) got the same email twice, once as <code>Ana@mail.com</code> and once as <code>ana@mail.com</code>. Number the rows of each email, case ignored, from the first signup, and every row after the first is a duplicate. Look at them first:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id, email, created_at</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id, email, created_at,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">         ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">           PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> LOWER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(email)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">           ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> created_at, id</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">         ) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> subscribers</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">) ranked</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn </span><span style="color:#CF222E;--shiki-dark:#FF7B72">></span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Then delete them, keeping the first signup of each email:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">DELETE</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> subscribers</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id </span><span style="color:#CF222E;--shiki-dark:#FF7B72">IN</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    SELECT</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">           ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">             PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> LOWER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(email)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">             ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> created_at, id</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">           ) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> subscribers</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  ) ranked</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn </span><span style="color:#CF222E;--shiki-dark:#FF7B72">></span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>This works in PostgreSQL, SQL Server, Oracle and SQLite. MySQL refuses a subquery on the table you delete from (error 1093); join on the ranked rows instead, as shown in <a href="/blog/databases/delete-old-documents-keep-latest-per-type/">Delete Old Documents and Keep Only the Latest per Type</a>. Run the delete in a transaction, check the number of deleted rows, and add a unique index on <code>LOWER(email)</code> afterwards, so duplicates can&#39;t come back.</p>
<h2 id="pagination">Pagination</h2>
<p>Before <code>LIMIT</code> and <code>OFFSET</code> were everywhere, <code>ROW_NUMBER()</code> was the way to get &quot;page 2&quot; in SQL Server and Oracle. Products 4 to 6 by price:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  SELECT</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price,</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">         ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, id) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">AS</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> products</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">) numbered</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> rn </span><span style="color:#CF222E;--shiki-dark:#FF7B72">BETWEEN</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 4</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> AND</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 6</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><a href="/playgrounds/sql/#query=SELECT%20name%2C%20price%0AFROM%20%28%0A%20%20SELECT%20name%2C%20price%2C%0A%20%20%20%20%20%20%20%20%20ROW_NUMBER%28%29%20OVER%20%28ORDER%20BY%20price%20DESC%2C%20id%29%20AS%20rn%0A%20%20FROM%20products%0A%29%20numbered%0AWHERE%20rn%20BETWEEN%204%20AND%206%3B">Run it in the SQL playground</a></p>
<p>Today, <code>LIMIT … OFFSET</code> (PostgreSQL, MySQL, SQLite) or <code>OFFSET … FETCH NEXT</code> (SQL Server 2012+, Oracle 12c+) is shorter and does the same:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> products</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, id</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">LIMIT</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 3</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> OFFSET </span><span style="color:#0550AE;--shiki-dark:#79C0FF">3</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><a href="/playgrounds/sql/#query=SELECT%20name%2C%20price%0AFROM%20products%0AORDER%20BY%20price%20DESC%2C%20id%0ALIMIT%203%20OFFSET%203%3B">Run it in the SQL playground</a></p>
<p>Both get slower on deep pages: to show rows 100,001 to 100,020, the database still reads and throws away the first 100,000. For large tables, use keyset pagination: remember the last row of the previous page (here the Mechanical keyboard, at 89.90 with id 1) and ask for the rows after it. It gives the same page as above:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">SELECT</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, price</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">FROM</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> products</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">WHERE</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 89</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">90</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> OR</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 89</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">90</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> AND</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id </span><span style="color:#CF222E;--shiki-dark:#FF7B72">></span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> price </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, id</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">LIMIT</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 3</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><a href="/playgrounds/sql/#query=SELECT%20name%2C%20price%0AFROM%20products%0AWHERE%20price%20%3C%2089.90%20OR%20%28price%20%3D%2089.90%20AND%20id%20%3E%201%29%0AORDER%20BY%20price%20DESC%2C%20id%0ALIMIT%203%3B">Run it in the SQL playground</a></p>
<p>With an index on the sorting columns, this stays fast on any page.</p>
<h2 id="make-the-numbers-repeatable">Make the Numbers Repeatable</h2>
<p>If the <code>ORDER BY</code> inside <code>OVER</code> can tie, the database may number tied rows in any order, and the order can change between runs, after an update or after a new index. With &quot;keep row number 1&quot;, that means keeping a different row each time. Always end the <code>ORDER BY</code> with a column that is unique, usually the primary key:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">ROW_NUMBER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">OVER</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">PARTITION</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> customer_id </span><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ordered_on </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, id </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="performance">Performance</h2>
<p>To number rows, the database sorts each partition by the window&#39;s <code>ORDER BY</code>. On a big table, that sort is most of the cost. An index on the partition columns followed by the order columns, like <code>(customer_id, ordered_on DESC, id DESC)</code>, can let the database read rows already in order instead of sorting them.</p>
<p>Filter early, too: a <code>WHERE</code> inside the subquery (like <code>WHERE ordered_on &gt;= &#39;2025-01-01&#39;</code>) runs before the numbering, so fewer rows are sorted. A filter on <code>rn</code> outside can&#39;t help with that.</p>
<h2 id="what-can-go-wrong">What Can Go Wrong</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Mistake</th>
<th>What happens</th>
<th>Fix</th>
</tr>
</thead>
<tbody><tr>
<td><code>WHERE rn = 1</code> in the same query</td>
<td>Error: the column doesn&#39;t exist yet</td>
<td>Filter in an outer query or a <code>WITH</code></td>
</tr>
<tr>
<td>No unique column at the end of ORDER BY</td>
<td>Ties get numbers in any order, rows change</td>
<td>End with the primary key: <code>…, id DESC</code></td>
</tr>
<tr>
<td>Forgetting <code>PARTITION BY</code></td>
<td>One numbering for the whole table</td>
<td>Partition by the group: <code>PARTITION BY user_id</code></td>
</tr>
<tr>
<td><code>ORDER BY</code> only inside <code>OVER</code></td>
<td>The result isn&#39;t sorted</td>
<td>Add an <code>ORDER BY</code> at the end of the query</td>
</tr>
<tr>
<td><code>ROW_NUMBER</code> when ties should share</td>
<td>One of two equal rows is left out of a top N</td>
<td>Use <code>RANK()</code> or <code>DENSE_RANK()</code></td>
</tr>
<tr>
<td>Using it on MySQL 5.7</td>
<td>Syntax error: no window functions before 8.0</td>
<td>Upgrade, or use a self-join</td>
</tr>
</tbody></table>
</div>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li><code>ROW_NUMBER() OVER (PARTITION BY group ORDER BY sort)</code> numbers the rows of each group 1, 2, 3, without merging them.</li>
<li>The <code>ORDER BY</code> inside <code>OVER</code> decides who gets 1; end it with a unique column so the numbers are always the same.</li>
<li>You can&#39;t filter on the number in the same query&#39;s <code>WHERE</code>: compute it in a subquery or a <code>WITH</code>, then filter, or use <code>QUALIFY</code> where it exists.</li>
<li><code>rn = 1</code> gives the latest (or first) row of each group, <code>rn &lt;= N</code> the top N, and <code>rn &gt; 1</code> the duplicates or old rows to delete.</li>
<li>On ties, <code>ROW_NUMBER</code> still gives distinct numbers; <code>RANK</code> repeats and skips, <code>DENSE_RANK</code> repeats without skipping.</li>
<li>Index the partition and order columns, and filter before numbering, to keep it fast on big tables.</li>
</ol>
`,headings:[{id:`the-example-database`,text:`The Example Database`},{id:`the-syntax`,text:`The Syntax`},{id:`start-over-for-each-group`,text:`Start Over for Each Group`},{id:`row-number-rank-and-dense-rank`,text:`ROW_NUMBER, RANK and DENSE_RANK`},{id:`filter-on-the-number`,text:`Filter on the Number`},{id:`the-latest-row-of-each-group`,text:`The Latest Row of Each Group`},{id:`number-the-rows-of-each-group`,text:`Number the Rows of Each Group`},{id:`remove-duplicates`,text:`Remove Duplicates`},{id:`pagination`,text:`Pagination`},{id:`make-the-numbers-repeatable`,text:`Make the Numbers Repeatable`},{id:`performance`,text:`Performance`},{id:`what-can-go-wrong`,text:`What Can Go Wrong`},{id:`the-answer-in-short`,text:`The Answer in Short`}],article:{urlPath:`/blog/databases/row-number-in-sql/`,date:`2026-11-18`}})})}));