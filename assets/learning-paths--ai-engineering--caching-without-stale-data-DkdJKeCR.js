import{j as e,t}from"./LoaderHider-Dg2G0-y9.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-D2MySlBB.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`ai-engineering`,name:`AI Engineering`,description:`A step-by-step AI engineer roadmap for developers: Python, how LLMs work, prompts, model APIs, embeddings and RAG, AI agents and MCP, evaluation, security and interview questions.`,keywords:`ai engineer roadmap, learn ai engineering, how to become an ai engineer, ai engineering roadmap, generative ai roadmap, llm engineer roadmap, learn llm, learn rag, learn ai agents, model context protocol, ai engineer interview questions`,level:`Intermediate`,added:`2027-01-01`,prerequisites:`You can write loops, conditions and functions in any language. You don't need machine learning or advanced math: this path is about building apps with existing models, not training new ones.`,accentClassName:`bg-fuchsia-500`,stages:[{title:`Python and APIs`,description:`An AI app is mostly normal software: code that calls an API and handles the answer. Python is the most common language for it, so start there.`,steps:[{id:`python-playground`,href:`/playgrounds/python/`,url:`/learning-paths/ai-engineering/python-playground/`,note:`Write Python in your browser and solve the exercises. Text, lists and dicts matter most here, because prompts and model answers are made of them.`,minutes:60,title:`Python Playground`,kind:`Playground`},{id:`python-quiz`,href:`/quiz/python/`,url:`/learning-paths/ai-engineering/python-quiz/`,note:`Check your Python before you go on. Read the explanation of every question you miss.`,minutes:20,title:`Python Quiz`,kind:`Quiz`},{id:`git-playground`,href:`/playgrounds/git/`,url:`/learning-paths/ai-engineering/git-playground/`,note:`You'll change prompts as often as code. Learn to save each version, compare two of them, and go back.`,minutes:40,title:`Git Playground`,kind:`Playground`},{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/learning-paths/ai-engineering/rest-api-design-best-practices/`,note:"You reach most models through an HTTP API. Learn how methods, URLs and status codes work, so that a `400` or a `429` tells you something.",minutes:30,title:`REST API Design: 10 Rules That Age Well`,kind:`Article`},{id:`calling-web-apis-from-python-with-requests`,href:`#coming-soon-calling-web-apis-from-python-with-requests`,url:`/learning-paths/ai-engineering/calling-web-apis-from-python-with-requests/`,note:`Send a POST request with a JSON body, read the answer, and handle timeouts and error status codes. Every model call works this way.`,minutes:40,title:`Calling Web APIs from Python with requests`,kind:`Coming soon`,comingSoon:!0}]},{title:`Language Models and Prompts`,description:`Learn what a model does with your text, why it can be wrong and sound sure, and how to ask for what you need.`,steps:[{id:`how-large-language-models-work-tokens-context-window-and-temperature`,href:`#coming-soon-how-large-language-models-work-tokens-context-window-and-temperature`,url:`/learning-paths/ai-engineering/how-large-language-models-work-tokens-context-window-and-temperature/`,note:`A model writes one token at a time, and only sees what fits in its context window. These two facts explain most of its limits, and your bill.`,minutes:45,title:`How Large Language Models Work: Tokens, Context Window and Temperature`,kind:`Coming soon`,comingSoon:!0},{id:`claude-certified-associate-foundations-study-guide`,href:`/blog/essentials/claude-certified-associate-foundations-study-guide/`,url:`/learning-paths/ai-engineering/claude-certified-associate-foundations-study-guide/`,note:`Read the domains on prompting and on checking the output, even if you don't take the exam. The advice works with any model: give context, show examples, and ask for sources.`,minutes:45,title:`Claude Certified Associate (Foundations): A Study Guide`,kind:`Article`},{id:`prompt-engineering-for-developers-instructions-examples-and-json-output`,href:`#coming-soon-prompt-engineering-for-developers-instructions-examples-and-json-output`,url:`/learning-paths/ai-engineering/prompt-engineering-for-developers-instructions-examples-and-json-output/`,note:`In an app, your code reads the answer. Learn to separate instructions from data, and to get JSON that matches a schema every time.`,minutes:45,title:`Prompt Engineering for Developers: Instructions, Examples and JSON Output`,kind:`Coming soon`,comingSoon:!0}]},{title:`Call a Model from Your Code`,description:`Move from a chat window to an app: send a request, stream the answer, handle errors and keep the cost low.`,steps:[{id:`build-your-first-llm-app-in-python-a-chat-with-memory-and-streaming`,href:`#coming-soon-build-your-first-llm-app-in-python-a-chat-with-memory-and-streaming`,url:`/learning-paths/ai-engineering/build-your-first-llm-app-in-python-a-chat-with-memory-and-streaming/`,note:`The model doesn't remember your last message: your app sends the conversation again each time. Build a small chat to see it happen.`,minutes:60,title:`Build Your First LLM App in Python: a Chat with Memory and Streaming`,kind:`Coming soon`,comingSoon:!0},{id:`amazon-bedrock-for-developers`,href:`/blog/aws/amazon-bedrock-for-developers/`,url:`/learning-paths/ai-engineering/amazon-bedrock-for-developers/`,note:`A real model API from start to end: the first call, streaming, tool use, errors and ways to pay less. The code is for AWS, but other providers use the same ideas.`,minutes:40,title:`Amazon Bedrock for Developers: Converse, Streaming, Tools and Knowledge Bases`,kind:`Article`},{id:`websockets-explained`,href:`/blog/web/websockets-explained/`,url:`/learning-paths/ai-engineering/websockets-explained/`,note:`Users don't want to wait 20 seconds in front of an empty screen. Compare WebSockets with Server-Sent Events, a simple way to show an answer while the model writes it.`,minutes:30,title:`WebSockets Explained, Step by Step`,kind:`Article`},{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/learning-paths/ai-engineering/rate-limiter/`,note:`Each model call costs money, and providers limit how many you can make. Learn how a limit works, then put one on your own users.`,minutes:35,title:`Design a Rate Limiter for an API`,kind:`Article`}]},{title:`RAG: Answers from Your Data`,description:`A model doesn't know your documents. RAG (retrieval-augmented generation) finds the useful passages first, then gives them to the model with the question.`,steps:[{id:`embeddings-and-vector-search-explained-with-examples`,href:`#coming-soon-embeddings-and-vector-search-explained-with-examples`,url:`/learning-paths/ai-engineering/embeddings-and-vector-search-explained-with-examples/`,note:`An embedding turns a text into numbers that stand for its meaning. That's how a search for "refund" can find a page that only says "money back".`,minutes:40,title:`Embeddings and Vector Search, Explained with Examples`,kind:`Coming soon`,comingSoon:!0},{id:`sql-playground`,href:`/playgrounds/sql/`,url:`/learning-paths/ai-engineering/sql-playground/`,note:`Your documents, users and past chats live in a database. Practice the queries you need to find and filter them.`,minutes:45,title:`SQL Playground`,kind:`Playground`},{id:`database-indexes-explained`,href:`/blog/databases/database-indexes-explained/`,url:`/learning-paths/ai-engineering/database-indexes-explained/`,note:`Without an index, a search reads every row. See how an index avoids that: a vector index has the same goal, for embeddings.`,minutes:30,title:`Database Indexes Explained`,kind:`Article`},{id:`build-a-rag-app-step-by-step-chunks-search-and-sources`,href:`#coming-soon-build-a-rag-app-step-by-step-chunks-search-and-sources`,url:`/learning-paths/ai-engineering/build-a-rag-app-step-by-step-chunks-search-and-sources/`,note:`Cut documents into chunks, find the closest ones, and make the model answer with its sources. It's one of the most useful projects to show an employer.`,minutes:90,title:`Build a RAG App Step by Step: Chunks, Search and Sources`,kind:`Coming soon`,comingSoon:!0}]},{title:`Agents and Tools`,description:`An agent is a model in a loop: it chooses a tool, looks at the result, and chooses again until the task is done.`,steps:[{id:`build-an-ai-agent-from-scratch-in-python`,href:`#coming-soon-build-an-ai-agent-from-scratch-in-python`,url:`/learning-paths/ai-engineering/build-an-ai-agent-from-scratch-in-python/`,note:`Write the loop yourself, without a framework: the model asks for a tool, your code runs it, and the result goes back to the model.`,minutes:75,title:`Build an AI Agent from Scratch in Python`,kind:`Coming soon`,comingSoon:!0},{id:`the-model-context-protocol-mcp-explained`,href:`#coming-soon-the-model-context-protocol-mcp-explained`,url:`/learning-paths/ai-engineering/the-model-context-protocol-mcp-explained/`,note:`MCP is a standard way to connect an AI app to tools and data. Write one server, and every app that supports MCP can use it.`,minutes:40,title:`The Model Context Protocol (MCP), Explained`,kind:`Coming soon`,comingSoon:!0},{id:`kiro-explained`,href:`/blog/aws/kiro-explained/`,url:`/learning-paths/ai-engineering/kiro-explained/`,note:`Look at a coding agent from the inside: written specs, rules for the project, hooks and MCP servers. Other coding tools have similar parts.`,minutes:30,title:`Kiro Explained: Specs, Steering, Hooks and MCP on AWS`,kind:`Article`},{id:`amazon-bedrock-agentcore-explained`,href:`/blog/aws/amazon-bedrock-agentcore-explained/`,url:`/learning-paths/ai-engineering/amazon-bedrock-agentcore-explained/`,note:`A loop on your laptop is easy. See what changes with thousands of users: separate sessions, memory, access rights and logs.`,minutes:35,title:`Amazon Bedrock AgentCore Explained: Running AI Agents in Production`,kind:`Article`},{id:`github-agent-host-protocol`,href:`/blog/system-design/github-agent-host-protocol/`,url:`/learning-paths/ai-engineering/github-agent-host-protocol/`,note:`An agent can work for hours, longer than you keep your editor open. See how GitHub keeps the session alive and lets several devices follow it.`,minutes:25,title:`GitHub's Agent Host Protocol: Agent Sessions That Follow You Across Devices`,kind:`Article`}]},{title:`Test, Secure and Ship`,description:`A demo that works once isn't a product. Measure the quality, protect your users and your keys, then put the app online.`,steps:[{id:`uber-agent-skills-evals`,href:`/blog/essentials/uber-agent-skills-evals/`,url:`/learning-paths/ai-engineering/uber-agent-skills-evals/`,note:`An eval is a test for AI output: real tasks, a clear idea of a good answer, and a score for each version. Start with 20 tasks, not 2,000.`,minutes:25,title:`How Uber Tests Thousands of AI Agent Skills, and What You Can Copy`,kind:`Article`},{id:`securing-ai-services-bedrock`,href:`/blog/aws/securing-ai-services-bedrock/`,url:`/learning-paths/ai-engineering/securing-ai-services-bedrock/`,note:`Prompt injection is when a text tells your model to ignore your rules. Learn to limit what the model can do, instead of hoping it will refuse.`,minutes:35,title:`Securing AI Services in Your App: Amazon Bedrock, Guardrails and Prompt Injection`,kind:`Article`},{id:`gitleaks-explained`,href:`/blog/essentials/gitleaks-explained/`,url:`/learning-paths/ai-engineering/gitleaks-explained/`,note:`A leaked model API key can cost you a lot of money. Find keys in your code before you push them.`,minutes:25,title:`Gitleaks Explained: Find Secrets in Your Git Repository`,kind:`Article`},{id:`caching-without-stale-data`,href:`/blog/system-design/caching-without-stale-data/`,url:`/learning-paths/ai-engineering/caching-without-stale-data/`,note:`Many users ask the same questions. A saved answer is fast and costs almost nothing, as long as you know when it's out of date.`,minutes:35,title:`Add a Cache Without Serving Stale Data`,kind:`Article`},{id:`docker-quiz`,href:`/quiz/docker/`,url:`/learning-paths/ai-engineering/docker-quiz/`,note:`Most AI apps are deployed in containers, like any other backend. Check that you know images, ports and volumes.`,minutes:20,title:`Docker Quiz`,kind:`Quiz`}]},{title:`Get Ready for Interviews`,description:`Review what you learned, then practice explaining it out loud with short, clear answers.`,steps:[{id:`aws-ai-services-quiz`,href:`/quiz/aws-ai-services/`,url:`/learning-paths/ai-engineering/aws-ai-services-quiz/`,note:`Real situations with models and agents on AWS: slow answers, limits, missing documents and tool calls. It shows which stage to read again.`,minutes:20,title:`AWS AI Services and Kiro Quiz (DVA-C03)`,kind:`Quiz`},{id:`generative-ai-interview-questions`,href:`/interview/generative-ai/`,url:`/learning-paths/ai-engineering/generative-ai-interview-questions/`,note:`Tokens, RAG, fine-tuning, agents, evaluation and prompt injection: the questions asked for AI engineer jobs, with short and long answers.`,minutes:90,title:`Generative AI interview questions`,kind:`Interview questions`},{id:`machine-learning-interview-questions`,href:`/interview/machine-learning/`,url:`/learning-paths/ai-engineering/machine-learning-interview-questions/`,note:`Overfitting, data leakage, precision and recall, neural networks and drift: the classic questions that still come up in AI interviews. Start with the junior ones.`,minutes:90,title:`Machine Learning interview questions`,kind:`Interview questions`},{id:`python-interview-questions`,href:`/interview/python/`,url:`/learning-paths/ai-engineering/python-interview-questions/`,note:`AI engineer interviews often include a Python part. Practice the language questions too, not only the AI ones.`,minutes:90,title:`Python interview questions`,kind:`Interview questions`},{id:`how-to-approach-a-system-design-interview`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,url:`/learning-paths/ai-engineering/how-to-approach-a-system-design-interview/`,note:`"Design a support chatbot for our documents" is a system design question. Learn a method to answer it calmly, from the needs to the limits.`,minutes:40,title:`How to Approach a System Design Interview`,kind:`Article`}]}]},stepId:`caching-without-stale-data`,html:`<p>The product page of an online shop gets 5,000 requests per second, and the database behind it is struggling. Everyone agrees: add a cache. The design question:</p>
<blockquote>
<p>How do you add a cache so the page stays fast, <strong>a changed price shows up within seconds</strong>, and the database <strong>survives when the cache is empty</strong>?</p>
</blockquote>
<p>Adding a cache takes ten lines. Adding one that never shows a wrong price and never takes the database down with it takes a bit more thought. There&#39;s a reason for the old joke: there are only two hard things in computer science, cache invalidation and naming things.</p>
<h2 id="the-basic-pattern-cache-aside">The Basic Pattern: Cache-Aside</h2>
<p>The most common pattern is <strong>cache-aside</strong>, also called lazy loading. The application checks the cache first, and on a miss, reads the database and fills the cache:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">public</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Product </span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getProduct</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">long</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    String</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> key</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "product:"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> +</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    Product</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cached</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cache.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">get</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (cached </span><span style="color:#CF222E;--shiki-dark:#FF7B72">!=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> null</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cached; </span><span style="color:#6E7781;--shiki-dark:#8B949E">// a hit: no database query</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    Product</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> product</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> products.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">findById</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(id);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    cache.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">set</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key, product, Duration.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">ofMinutes</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">10</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">));</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> product;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Spring can do the same with one annotation:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Cacheable</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">value</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "products"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">key</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "#id"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">public</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Product </span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getProduct</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">long</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> products.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">findById</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(id);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>With a 99% hit rate, the database goes from 5,000 queries a second to 50. The <strong>TTL</strong> (time to live), 10 minutes here, makes every entry disappear eventually, so nothing stays wrong forever.</p>
<p>But 10 minutes is far too long for a price. When the price changes, the cache must know.</p>
<h2 id="problem-1-stale-data-after-an-update">Problem 1: Stale Data After an Update</h2>
<h3 id="delete-the-entry-don-t-update-it">Delete the entry, don&#39;t update it</h3>
<p>When a product changes, there are two options: write the new value into the cache, or delete the entry and let the next read fill it. <strong>Delete it.</strong> Updating looks more efficient, but two writers can race:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Time</th>
<th>Writer A</th>
<th>Writer B</th>
<th>Database</th>
<th>Cache</th>
</tr>
</thead>
<tbody><tr>
<td>1</td>
<td>Saves price 10 to the database</td>
<td></td>
<td>10</td>
<td>8</td>
</tr>
<tr>
<td>2</td>
<td></td>
<td>Saves price 12 to the database</td>
<td>12</td>
<td>8</td>
</tr>
<tr>
<td>3</td>
<td></td>
<td>Writes 12 into the cache</td>
<td>12</td>
<td>12</td>
</tr>
<tr>
<td>4</td>
<td>Writes 10 into the cache</td>
<td></td>
<td>12</td>
<td>10</td>
</tr>
</tbody></table>
</div>
<p>The database says 12, the cache says 10, and it stays wrong until the TTL runs out. Deleting has no such race: whatever order the deletes run in, the entry is gone, and the next read loads the latest value. Deleting is also cheaper when an entry is built from several tables: you don&#39;t have to rebuild it on every write.</p>
<h3 id="update-the-database-first-then-delete">Update the database first, then delete</h3>
<p>The order matters too. If you delete first, a reader can sneak in between:</p>
<ol>
<li>The writer deletes the cache entry.</li>
<li>A reader misses, reads the <strong>old</strong> price from the database, and caches it.</li>
<li>The writer saves the new price to the database.</li>
</ol>
<p>The cache now holds the old price, until the TTL. So: <strong>save to the database, then delete the cache entry.</strong></p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Transactional</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">public</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> updatePrice</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">long</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id, BigDecimal price) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    products.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">updatePrice</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(id, price);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    events.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">publishEvent</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#CF222E;--shiki-dark:#FF7B72">new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> PriceChanged</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(id));</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">// Runs once the transaction has committed, so no reader can load</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">// the old value from a transaction that hasn't finished.</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">TransactionalEventListener</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">phase</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> TransactionPhase.AFTER_COMMIT)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">public</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> onPriceChanged</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(PriceChanged event) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    cache.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">delete</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"product:"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> +</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> event.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">productId</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">());</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Delete <strong>after the commit</strong>. If you delete inside the transaction, a reader can miss, read the old committed value, and cache it before your transaction commits.</p>
<h3 id="the-race-that-s-left">The race that&#39;s left</h3>
<p>Even &quot;update, then delete&quot; has a rare race. A reader misses and reads the old price, the writer updates and deletes, then the reader, which was slow, writes the old price into the cache. It needs a reader to be slower than a whole write, so it&#39;s rare, but under load it happens. Three ways to deal with it:</p>
<ul>
<li><strong>Keep a TTL anyway.</strong> It bounds how long any mistake can last. This is why you always set one, even with perfect invalidation.</li>
<li><strong>Delete twice.</strong> Delete right after the commit, and again a second or so later, which catches the slow reader. It&#39;s cheap and widely used.</li>
<li><strong>Invalidate from the database&#39;s change log.</strong> A tool like Debezium reads the database&#39;s change stream (change data capture) and deletes the cache entry for every committed change, from one place, even for updates made outside your application. It&#39;s more infrastructure, but it&#39;s the most reliable.</li>
</ul>
<h3 id="when-there-are-many-servers-with-local-caches">When there are many servers with local caches</h3>
<p>A cache in each server&#39;s memory (like Caffeine) is even faster than Redis, but a delete on one server leaves the others stale. Either keep the local TTL very short (a few seconds), or broadcast invalidations to every server, with Redis pub/sub for example. A common setup is two levels: a small local cache with a short TTL in front of a shared Redis.</p>
<h2 id="problem-2-the-stampede-when-a-popular-entry-expires">Problem 2: The Stampede When a Popular Entry Expires</h2>
<p>The home page&#39;s best-selling product is in the cache, read 2,000 times a second. Its entry expires. In the next few milliseconds, hundreds of requests miss at once, and <strong>all of them</strong> query the database for the same product. If the query is slow, more requests pile up behind it. This is a <strong>cache stampede</strong>, or thundering herd.</p>
<p>The fixes:</p>
<ul>
<li><strong>Let one request rebuild.</strong> On a miss, try to take a short lock in Redis with <code>SET lock:product:42 1 NX PX 5000</code>. The one that gets it reads the database and fills the cache; the others wait a few milliseconds and read the cache again, or get the old value if you kept it.</li>
<li><strong>Coalesce within a server.</strong> Within one server, concurrent misses for the same key can share one database call. Caffeine&#39;s <code>get(key, loader)</code> does this out of the box.</li>
<li><strong>Serve stale while refreshing.</strong> Store the value with a &quot;refresh after&quot; time, shorter than its real expiry. After that time, return the cached value right away and refresh it in the background. Users never wait, and only one refresh runs.</li>
<li><strong>Refresh early, at random.</strong> Each reader that finds an entry close to its expiry has a small chance of refreshing it early, and the chance grows as the expiry nears. Popular entries get refreshed before they expire, by one request, without any lock. It&#39;s known as probabilistic early expiration.</li>
</ul>
<h2 id="problem-3-penetration-by-things-that-don-t-exist">Problem 3: Penetration by Things That Don&#39;t Exist</h2>
<p>A bot asks for products <code>/products/999999901</code>, <code>/products/999999902</code>… None of them exist. A miss on a product that doesn&#39;t exist caches nothing, so <strong>every request goes to the database</strong>, and the cache protects nothing.</p>
<ul>
<li><strong>Cache the &quot;not found&quot; too</strong>, with a short TTL, like a minute: a negative cache.</li>
<li>For huge sets of possible keys, put a <strong>Bloom filter</strong> in front: a compact structure that answers &quot;definitely not there&quot; or &quot;maybe there&quot;. Load every existing product id into it, and reject the ids it has never seen without a database query.</li>
<li><strong>Validate the input</strong> and rate-limit clients that make many misses.</li>
</ul>
<h2 id="problem-4-the-avalanche-when-everything-expires-at-once">Problem 4: The Avalanche When Everything Expires at Once</h2>
<p>Two related disasters:</p>
<ul>
<li><strong>Many entries expire at the same moment.</strong> You loaded the whole catalog at 3:00 with a one-hour TTL, so at 4:00 everything expires together, and the database takes the whole load at once.</li>
<li><strong>The cache restarts empty</strong>, or the cache cluster goes down. Every request becomes a miss.</li>
</ul>
<p>The fixes:</p>
<ul>
<li><strong>Add jitter to TTLs.</strong> Instead of exactly 60 minutes, use 60 minutes plus or minus a random 10%. Expiries spread out.</li>
<li><strong>Warm the cache</strong> before sending traffic to a new cache node: load the most popular keys first.</li>
<li><strong>Protect the database.</strong> Limit how many queries can reach it at once (a connection pool limit, a bulkhead or a circuit breaker), so a cold cache makes requests slower instead of taking the database down.</li>
<li><strong>Make the cache highly available:</strong> Redis replicas with automatic failover, so losing one node doesn&#39;t empty the cache.</li>
</ul>
<h2 id="other-patterns-you-might-be-asked-about">Other Patterns You Might Be Asked About</h2>
<ul>
<li><strong>Read-through:</strong> like cache-aside, but the cache itself loads missing entries from the database. The application only talks to the cache.</li>
<li><strong>Write-through:</strong> every write goes to the cache and the database together. Reads are always fresh, but every write is slower, and the race between two writers comes back.</li>
<li><strong>Write-behind:</strong> writes go to the cache, and are saved to the database later, in batches. Very fast writes, but data is lost if the cache crashes before it saves. Fine for view counters, not for orders.</li>
<li><strong>HTTP caching and CDNs:</strong> for public pages, <code>Cache-Control</code> headers let browsers and a CDN cache responses close to users, before they even reach your servers. The same rules apply: a short <code>max-age</code>, or a way to purge on change.</li>
</ul>
<h2 id="every-failure-and-what-happens">Every Failure, and What Happens</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>What goes wrong</th>
<th>What happens</th>
<th>Result</th>
</tr>
</thead>
<tbody><tr>
<td>A price changes</td>
<td>The entry is deleted after the commit; the next read loads it</td>
<td>The new price, within milliseconds</td>
</tr>
<tr>
<td>Two writers update at once</td>
<td>Both delete instead of writing values</td>
<td>No old value written over a new one</td>
</tr>
<tr>
<td>A slow reader caches an old value</td>
<td>A second, delayed delete and the TTL remove it</td>
<td>Stale for a second, at worst</td>
</tr>
<tr>
<td>A popular entry expires</td>
<td>One request rebuilds it; the others wait or get the stale value</td>
<td>One database query, not hundreds</td>
</tr>
<tr>
<td>A bot requests products that don&#39;t exist</td>
<td>&quot;Not found&quot; is cached briefly, or a Bloom filter rejects them</td>
<td>The database isn&#39;t hit</td>
</tr>
<tr>
<td>Many entries expire together</td>
<td>TTLs have jitter, so they don&#39;t</td>
<td>The load stays spread out</td>
</tr>
<tr>
<td>The cache restarts empty</td>
<td>It&#39;s warmed first, and a limit protects the database</td>
<td>Slower for a while, not down</td>
</tr>
</tbody></table>
</div>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>Use <strong>cache-aside</strong>: read from the cache, and on a miss, read the database and fill the cache, always with a <strong>TTL</strong>.</li>
<li>On a change, <strong>update the database, then delete</strong> the cache entry, after the commit. Delete, don&#39;t update.</li>
<li>Close the remaining gap with a <strong>delayed second delete</strong>, or invalidate from the database&#39;s <strong>change log</strong>.</li>
<li>Stop <strong>stampedes</strong> by letting one request rebuild an entry, or serve the stale value while refreshing.</li>
<li>Cache <strong>&quot;not found&quot;</strong> results, and filter impossible keys, so missing items can&#39;t bypass the cache.</li>
<li>Add <strong>jitter</strong> to TTLs, warm new caches, and <strong>limit</strong> the load that can reach the database.</li>
</ol>
`,headings:[{id:`the-basic-pattern-cache-aside`,text:`The Basic Pattern: Cache-Aside`},{id:`problem-1-stale-data-after-an-update`,text:`Problem 1: Stale Data After an Update`},{id:`problem-2-the-stampede-when-a-popular-entry-expires`,text:`Problem 2: The Stampede When a Popular Entry Expires`},{id:`problem-3-penetration-by-things-that-don-t-exist`,text:`Problem 3: Penetration by Things That Don't Exist`},{id:`problem-4-the-avalanche-when-everything-expires-at-once`,text:`Problem 4: The Avalanche When Everything Expires at Once`},{id:`other-patterns-you-might-be-asked-about`,text:`Other Patterns You Might Be Asked About`},{id:`every-failure-and-what-happens`,text:`Every Failure, and What Happens`},{id:`the-answer-in-short`,text:`The Answer in Short`}],article:{urlPath:`/blog/system-design/caching-without-stale-data/`,date:`2026-11-16`}})})}));