import{j as e,t}from"./LoaderHider-DtKCpcmp.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./LearningPathPage-CDPvcA47.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`ai-engineering`,name:`AI Engineering`,description:`A step-by-step AI engineer roadmap for developers: Python, how LLMs work, prompts, model APIs, embeddings and RAG, AI agents and MCP, evaluation, security and interview questions.`,keywords:`ai engineer roadmap, learn ai engineering, how to become an ai engineer, ai engineering roadmap, generative ai roadmap, llm engineer roadmap, learn llm, learn rag, learn ai agents, model context protocol, ai engineer interview questions`,level:`Intermediate`,added:`2027-01-01`,prerequisites:`You can write loops, conditions and functions in any language. You don't need machine learning or advanced math: this path is about building apps with existing models, not training new ones.`,accentClassName:`bg-fuchsia-500`,stages:[{title:`Python and APIs`,description:`An AI app is mostly normal software: code that calls an API and handles the answer. Python is the most common language for it, so start there.`,steps:[{id:`python-playground`,href:`/playgrounds/python/`,url:`/learning-paths/ai-engineering/python-playground/`,note:`Write Python in your browser and solve the exercises. Text, lists and dicts matter most here, because prompts and model answers are made of them.`,minutes:60,title:`Python Playground`,kind:`Playground`},{id:`python-quiz`,href:`/quiz/python/`,url:`/learning-paths/ai-engineering/python-quiz/`,note:`Check your Python before you go on. Read the explanation of every question you miss.`,minutes:20,title:`Python Quiz`,kind:`Quiz`},{id:`numpy-playground`,href:`/playgrounds/numpy/`,url:`/learning-paths/ai-engineering/numpy-playground/`,note:`Models turn text into arrays of numbers, and NumPy is how Python works with them. Learn shapes, axes and broadcasting with exercises that run in your browser.`,minutes:45,title:`NumPy Playground`,kind:`Playground`},{id:`git-playground`,href:`/playgrounds/git/`,url:`/learning-paths/ai-engineering/git-playground/`,note:`You'll change prompts as often as code. Learn to save each version, compare two of them, and go back.`,minutes:40,title:`Git Playground`,kind:`Playground`},{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/learning-paths/ai-engineering/rest-api-design-best-practices/`,note:"You reach most models through an HTTP API. Learn how methods, URLs and status codes work, so that a `400` or a `429` tells you something.",minutes:30,title:`REST API Design: 10 Rules That Age Well`,kind:`Article`},{id:`calling-web-apis-from-python-with-requests`,href:`#coming-soon-calling-web-apis-from-python-with-requests`,url:`/learning-paths/ai-engineering/calling-web-apis-from-python-with-requests/`,note:`Send a POST request with a JSON body, read the answer, and handle timeouts and error status codes. Every model call works this way.`,minutes:40,title:`Calling Web APIs from Python with requests`,kind:`Coming soon`,comingSoon:!0}]},{title:`Language Models and Prompts`,description:`Learn what a model does with your text, why it can be wrong and sound sure, and how to ask for what you need.`,steps:[{id:`how-large-language-models-work-tokens-context-window-and-temperature`,href:`#coming-soon-how-large-language-models-work-tokens-context-window-and-temperature`,url:`/learning-paths/ai-engineering/how-large-language-models-work-tokens-context-window-and-temperature/`,note:`A model writes one token at a time, and only sees what fits in its context window. These two facts explain most of its limits, and your bill.`,minutes:45,title:`How Large Language Models Work: Tokens, Context Window and Temperature`,kind:`Coming soon`,comingSoon:!0},{id:`claude-certified-associate-foundations-study-guide`,href:`/blog/essentials/claude-certified-associate-foundations-study-guide/`,url:`/learning-paths/ai-engineering/claude-certified-associate-foundations-study-guide/`,note:`Read the domains on prompting and on checking the output, even if you don't take the exam. The advice works with any model: give context, show examples, and ask for sources.`,minutes:45,title:`Claude Certified Associate (Foundations): A Study Guide`,kind:`Article`},{id:`prompt-engineering-for-developers-instructions-examples-and-json-output`,href:`#coming-soon-prompt-engineering-for-developers-instructions-examples-and-json-output`,url:`/learning-paths/ai-engineering/prompt-engineering-for-developers-instructions-examples-and-json-output/`,note:`In an app, your code reads the answer. Learn to separate instructions from data, and to get JSON that matches a schema every time.`,minutes:45,title:`Prompt Engineering for Developers: Instructions, Examples and JSON Output`,kind:`Coming soon`,comingSoon:!0}]},{title:`Call a Model from Your Code`,description:`Move from a chat window to an app: send a request, stream the answer, handle errors and keep the cost low.`,steps:[{id:`build-your-first-llm-app-in-python-a-chat-with-memory-and-streaming`,href:`#coming-soon-build-your-first-llm-app-in-python-a-chat-with-memory-and-streaming`,url:`/learning-paths/ai-engineering/build-your-first-llm-app-in-python-a-chat-with-memory-and-streaming/`,note:`The model doesn't remember your last message: your app sends the conversation again each time. Build a small chat to see it happen.`,minutes:60,title:`Build Your First LLM App in Python: a Chat with Memory and Streaming`,kind:`Coming soon`,comingSoon:!0},{id:`amazon-bedrock-for-developers`,href:`/blog/aws/amazon-bedrock-for-developers/`,url:`/learning-paths/ai-engineering/amazon-bedrock-for-developers/`,note:`A real model API from start to end: the first call, streaming, tool use, errors and ways to pay less. The code is for AWS, but other providers use the same ideas.`,minutes:40,title:`Amazon Bedrock for Developers: Converse, Streaming, Tools and Knowledge Bases`,kind:`Article`},{id:`websockets-explained`,href:`/blog/web/websockets-explained/`,url:`/learning-paths/ai-engineering/websockets-explained/`,note:`Users don't want to wait 20 seconds in front of an empty screen. Compare WebSockets with Server-Sent Events, a simple way to show an answer while the model writes it.`,minutes:30,title:`WebSockets Explained, Step by Step`,kind:`Article`},{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/learning-paths/ai-engineering/rate-limiter/`,note:`Each model call costs money, and providers limit how many you can make. Learn how a limit works, then put one on your own users.`,minutes:35,title:`Design a Rate Limiter for an API`,kind:`Article`}]},{title:`RAG: Answers from Your Data`,description:`A model doesn't know your documents. RAG (retrieval-augmented generation) finds the useful passages first, then gives them to the model with the question.`,steps:[{id:`embeddings-and-vector-search-explained-with-examples`,href:`#coming-soon-embeddings-and-vector-search-explained-with-examples`,url:`/learning-paths/ai-engineering/embeddings-and-vector-search-explained-with-examples/`,note:`An embedding turns a text into numbers that stand for its meaning. That's how a search for "refund" can find a page that only says "money back".`,minutes:40,title:`Embeddings and Vector Search, Explained with Examples`,kind:`Coming soon`,comingSoon:!0},{id:`sql-playground`,href:`/playgrounds/sql/`,url:`/learning-paths/ai-engineering/sql-playground/`,note:`Your documents, users and past chats live in a database. Practice the queries you need to find and filter them.`,minutes:45,title:`SQL Playground`,kind:`Playground`},{id:`database-indexes-explained`,href:`/blog/databases/database-indexes-explained/`,url:`/learning-paths/ai-engineering/database-indexes-explained/`,note:`Without an index, a search reads every row. See how an index avoids that: a vector index has the same goal, for embeddings.`,minutes:30,title:`Database Indexes Explained`,kind:`Article`},{id:`build-a-rag-app-step-by-step-chunks-search-and-sources`,href:`#coming-soon-build-a-rag-app-step-by-step-chunks-search-and-sources`,url:`/learning-paths/ai-engineering/build-a-rag-app-step-by-step-chunks-search-and-sources/`,note:`Cut documents into chunks, find the closest ones, and make the model answer with its sources. It's one of the most useful projects to show an employer.`,minutes:90,title:`Build a RAG App Step by Step: Chunks, Search and Sources`,kind:`Coming soon`,comingSoon:!0}]},{title:`Agents and Tools`,description:`An agent is a model in a loop: it chooses a tool, looks at the result, and chooses again until the task is done.`,steps:[{id:`build-an-ai-agent-from-scratch-in-python`,href:`#coming-soon-build-an-ai-agent-from-scratch-in-python`,url:`/learning-paths/ai-engineering/build-an-ai-agent-from-scratch-in-python/`,note:`Write the loop yourself, without a framework: the model asks for a tool, your code runs it, and the result goes back to the model.`,minutes:75,title:`Build an AI Agent from Scratch in Python`,kind:`Coming soon`,comingSoon:!0},{id:`the-model-context-protocol-mcp-explained`,href:`#coming-soon-the-model-context-protocol-mcp-explained`,url:`/learning-paths/ai-engineering/the-model-context-protocol-mcp-explained/`,note:`MCP is a standard way to connect an AI app to tools and data. Write one server, and every app that supports MCP can use it.`,minutes:40,title:`The Model Context Protocol (MCP), Explained`,kind:`Coming soon`,comingSoon:!0},{id:`kiro-explained`,href:`/blog/aws/kiro-explained/`,url:`/learning-paths/ai-engineering/kiro-explained/`,note:`Look at a coding agent from the inside: written specs, rules for the project, hooks and MCP servers. Other coding tools have similar parts.`,minutes:30,title:`Kiro Explained: Specs, Steering, Hooks and MCP on AWS`,kind:`Article`},{id:`amazon-bedrock-agentcore-explained`,href:`/blog/aws/amazon-bedrock-agentcore-explained/`,url:`/learning-paths/ai-engineering/amazon-bedrock-agentcore-explained/`,note:`A loop on your laptop is easy. See what changes with thousands of users: separate sessions, memory, access rights and logs.`,minutes:35,title:`Amazon Bedrock AgentCore Explained: Running AI Agents in Production`,kind:`Article`},{id:`github-agent-host-protocol`,href:`/blog/system-design/github-agent-host-protocol/`,url:`/learning-paths/ai-engineering/github-agent-host-protocol/`,note:`An agent can work for hours, longer than you keep your editor open. See how GitHub keeps the session alive and lets several devices follow it.`,minutes:25,title:`GitHub's Agent Host Protocol: Agent Sessions That Follow You Across Devices`,kind:`Article`}]},{title:`Test, Secure and Ship`,description:`A demo that works once isn't a product. Measure the quality, protect your users and your keys, then put the app online.`,steps:[{id:`uber-agent-skills-evals`,href:`/blog/essentials/uber-agent-skills-evals/`,url:`/learning-paths/ai-engineering/uber-agent-skills-evals/`,note:`An eval is a test for AI output: real tasks, a clear idea of a good answer, and a score for each version. Start with 20 tasks, not 2,000.`,minutes:25,title:`How Uber Tests Thousands of AI Agent Skills, and What You Can Copy`,kind:`Article`},{id:`securing-ai-services-bedrock`,href:`/blog/aws/securing-ai-services-bedrock/`,url:`/learning-paths/ai-engineering/securing-ai-services-bedrock/`,note:`Prompt injection is when a text tells your model to ignore your rules. Learn to limit what the model can do, instead of hoping it will refuse.`,minutes:35,title:`Securing AI Services in Your App: Amazon Bedrock, Guardrails and Prompt Injection`,kind:`Article`},{id:`gitleaks-explained`,href:`/blog/essentials/gitleaks-explained/`,url:`/learning-paths/ai-engineering/gitleaks-explained/`,note:`A leaked model API key can cost you a lot of money. Find keys in your code before you push them.`,minutes:25,title:`Gitleaks Explained: Find Secrets in Your Git Repository`,kind:`Article`},{id:`caching-without-stale-data`,href:`/blog/system-design/caching-without-stale-data/`,url:`/learning-paths/ai-engineering/caching-without-stale-data/`,note:`Many users ask the same questions. A saved answer is fast and costs almost nothing, as long as you know when it's out of date.`,minutes:35,title:`Add a Cache Without Serving Stale Data`,kind:`Article`},{id:`docker-quiz`,href:`/quiz/docker/`,url:`/learning-paths/ai-engineering/docker-quiz/`,note:`Most AI apps are deployed in containers, like any other backend. Check that you know images, ports and volumes.`,minutes:20,title:`Docker Quiz`,kind:`Quiz`}]},{title:`Get Ready for Interviews`,description:`Review what you learned, then practice explaining it out loud with short, clear answers.`,steps:[{id:`aws-ai-services-quiz`,href:`/quiz/aws-ai-services/`,url:`/learning-paths/ai-engineering/aws-ai-services-quiz/`,note:`Real situations with models and agents on AWS: slow answers, limits, missing documents and tool calls. It shows which stage to read again.`,minutes:20,title:`AWS AI Services and Kiro Quiz (DVA-C03)`,kind:`Quiz`},{id:`generative-ai-interview-questions`,href:`/interview/generative-ai/`,url:`/learning-paths/ai-engineering/generative-ai-interview-questions/`,note:`Tokens, RAG, fine-tuning, agents, evaluation and prompt injection: the questions asked for AI engineer jobs, with short and long answers.`,minutes:90,title:`Generative AI interview questions`,kind:`Interview questions`},{id:`machine-learning-interview-questions`,href:`/interview/machine-learning/`,url:`/learning-paths/ai-engineering/machine-learning-interview-questions/`,note:`Overfitting, data leakage, precision and recall, neural networks and drift: the classic questions that still come up in AI interviews. Start with the junior ones.`,minutes:90,title:`Machine Learning interview questions`,kind:`Interview questions`},{id:`python-interview-questions`,href:`/interview/python/`,url:`/learning-paths/ai-engineering/python-interview-questions/`,note:`AI engineer interviews often include a Python part. Practice the language questions too, not only the AI ones.`,minutes:90,title:`Python interview questions`,kind:`Interview questions`},{id:`how-to-approach-a-system-design-interview`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,url:`/learning-paths/ai-engineering/how-to-approach-a-system-design-interview/`,note:`"Design a support chatbot for our documents" is a system design question. Learn a method to answer it calmly, from the needs to the limits.`,minutes:40,title:`How to Approach a System Design Interview`,kind:`Article`}]}]},stepId:`rate-limiter`,html:`<p>Another classic design question:</p>
<blockquote>
<p>Your public API must allow each API key <strong>100 requests per minute</strong>. Extra requests get <code>429 Too Many Requests</code>. The API runs on 10 servers behind a load balancer. How do you design the rate limiter?</p>
</blockquote>
<p>A rate limiter protects your servers from overload, stops one client from hogging capacity that others need, slows down brute-force attacks on login forms, and keeps costs under control when each request is expensive. It sits in front of everything, so it must be <strong>correct</strong> (no client gets far more than its limit), <strong>fast</strong> (it runs on every request) and <strong>reliable</strong> (it must not take the API down with it).</p>
<h2 id="the-naive-version">The Naive Version</h2>
<p>The first idea is a counter in memory:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">private</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> final</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Map</span><span style="color:#953800;--shiki-dark:#FFA657">&#x3C;</span><span style="color:#CF222E;--shiki-dark:#FF7B72">String</span><span style="color:#953800;--shiki-dark:#FFA657">, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">Integer</span><span style="color:#953800;--shiki-dark:#FFA657">> </span><span style="color:#1F2328;--shiki-dark:#E6EDF3">counts</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ConcurrentHashMap&#x3C;>();</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">boolean</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> allow</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(String apiKey) {</span></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">    // Reset every minute by a scheduled task.</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> counts.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">merge</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(apiKey, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, Integer</span><span style="color:#CF222E;--shiki-dark:#FF7B72">::</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">sum) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;=</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 100</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>It has two problems.</p>
<p><strong>Each server counts alone.</strong> The load balancer spreads a client&#39;s requests over 10 servers, and each one allows 100. The client gets up to <strong>1,000 requests a minute</strong>. The count must be shared.</p>
<p><strong>The window resets all at once.</strong> With a counter per calendar minute, a client can send 100 requests at 12:00:59 and 100 more at 12:01:00: <strong>200 requests in two seconds</strong>, and the limiter is happy. That&#39;s the weakness of the <strong>fixed window</strong>.</p>
<p>So we need two decisions: which algorithm counts, and where the count lives.</p>
<h2 id="the-algorithms">The Algorithms</h2>
<h3 id="fixed-window">Fixed window</h3>
<p>Count requests per calendar window (12:00 to 12:01, 12:01 to 12:02…) and reject above the limit.</p>
<ul>
<li><strong>Pros:</strong> one counter per client, trivial to build.</li>
<li><strong>Cons:</strong> up to twice the limit around a window boundary.</li>
</ul>
<h3 id="sliding-window-log">Sliding window log</h3>
<p>Keep the timestamp of every request. To decide, drop the timestamps older than one minute and count the rest.</p>
<ul>
<li><strong>Pros:</strong> exact. &quot;100 in any 60 seconds&quot; means exactly that.</li>
<li><strong>Cons:</strong> stores up to 100 timestamps per client. With a million clients, that&#39;s a lot of memory.</li>
</ul>
<h3 id="sliding-window-counter">Sliding window counter</h3>
<p>Keep the fixed-window counts of the <strong>current</strong> and <strong>previous</strong> minute, and weigh the previous one by how much of it is still inside the last 60 seconds:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>estimate = previous × (1 − elapsed / 60s) + current</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>At 12:01:15, 25% of the current minute has passed, so 75% of the previous minute still counts. With 80 requests last minute and 30 this minute: 80 × 0.75 + 30 = 90. Allowed.</p>
<ul>
<li><strong>Pros:</strong> two counters per client, and no boundary burst.</li>
<li><strong>Cons:</strong> an approximation, since it assumes the previous minute&#39;s requests were spread evenly. In practice it&#39;s very close.</li>
</ul>
<h3 id="token-bucket">Token bucket</h3>
<p>Each client has a bucket holding up to <code>capacity</code> tokens, refilled at a steady <code>rate</code>. Each request takes a token; with no token left, it&#39;s rejected.</p>
<ul>
<li><strong>Pros:</strong> allows <strong>short bursts</strong> (up to the capacity) while holding the <strong>average</strong> rate. Two numbers per client: tokens left and last refill time. This is what AWS, Stripe and most API gateways use.</li>
<li><strong>Cons:</strong> two settings to tune instead of one.</li>
</ul>
<h3 id="leaky-bucket">Leaky bucket</h3>
<p>Requests go into a queue that&#39;s processed at a fixed rate; when the queue is full, new requests are dropped.</p>
<ul>
<li><strong>Pros:</strong> a perfectly smooth outflow, great in front of a fragile downstream system.</li>
<li><strong>Cons:</strong> requests wait instead of being answered at once, which suits traffic shaping more than an API&#39;s yes-or-no check.</li>
</ul>
<h3 id="which-one">Which one?</h3>
<div data-table-scroll><table>
<thead>
<tr>
<th>Algorithm</th>
<th>Memory per client</th>
<th>Bursts at the boundary</th>
<th>Allows planned bursts</th>
<th>Exact</th>
</tr>
</thead>
<tbody><tr>
<td>Fixed window</td>
<td>1 counter</td>
<td>Yes, up to 2×</td>
<td>No</td>
<td>Per window only</td>
</tr>
<tr>
<td>Sliding window log</td>
<td>1 entry a request</td>
<td>No</td>
<td>No</td>
<td>Yes</td>
</tr>
<tr>
<td>Sliding window counter</td>
<td>2 counters</td>
<td>No</td>
<td>No</td>
<td>Close</td>
</tr>
<tr>
<td>Token bucket</td>
<td>2 numbers</td>
<td>No</td>
<td>Yes, up to capacity</td>
<td>Yes, for its rule</td>
</tr>
<tr>
<td>Leaky bucket</td>
<td>A queue</td>
<td>No</td>
<td>No, it smooths</td>
<td>Yes, for its rule</td>
</tr>
</tbody></table>
</div>
<p>For a public API, the <strong>token bucket</strong> is the usual answer: clients get the steady rate they pay for, plus a little slack for bursts, like loading a page that fires 10 requests at once. If the requirement really is &quot;never more than 100 in any 60 seconds&quot;, use the <strong>sliding window counter</strong>.</p>
<h2 id="where-the-count-lives-a-shared-store">Where the Count Lives: a Shared Store</h2>
<p>Every server must see the same count, so the counters go in a shared, fast store. <strong>Redis</strong> is the usual choice: it&#39;s in memory, it answers in well under a millisecond, and it can expire keys by itself.</p>
<h3 id="don-t-read-then-write">Don&#39;t read, then write</h3>
<p>The tempting code reads the count, checks it, and writes it back:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">// Don't: two servers can read 99 at the same time, and both allow.</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">int</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> count</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> redis.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">get</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (count </span><span style="color:#CF222E;--shiki-dark:#FF7B72">&#x3C;</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 100</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    redis.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">set</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key, count </span><span style="color:#CF222E;--shiki-dark:#FF7B72">+</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 1</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> true</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">return</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> false</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Two servers can read 99 at the same moment, both allow, and both write 100: one request too many. Under load, many more slip through. The check and the update must be <strong>one atomic step</strong>.</p>
<h3 id="a-fixed-window-with-incr">A fixed window with INCR</h3>
<p>Redis&#39;s <code>INCR</code> adds one and returns the new value atomically, so it&#39;s both the check and the update:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">INCR</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> rate:key_abc:202611161201</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">EXPIRE</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> rate:key_abc:202611161201</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 60</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> NX</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The minute is in the key, so each window gets a fresh counter, and <code>EXPIRE … NX</code> (Redis 7) sets the expiry only when the key is new. If <code>INCR</code> returns more than 100, reject. Send both commands in one round trip with a pipeline or a <code>MULTI</code> transaction, so a crash between them can&#39;t leave a counter without an expiry.</p>
<h3 id="a-token-bucket-with-a-lua-script">A token bucket with a Lua script</h3>
<p>A token bucket reads two values, computes, and writes two values: that&#39;s several commands, so it needs a <strong>Lua script</strong>, which Redis runs atomically, with no other command in between:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>-- KEYS[1]: the bucket. ARGV: capacity, refill rate per second, now in ms.</span></span>
<span class="line"><span>local capacity = tonumber(ARGV[1])</span></span>
<span class="line"><span>local rate     = tonumber(ARGV[2])</span></span>
<span class="line"><span>local now      = tonumber(ARGV[3])</span></span>
<span class="line"><span></span></span>
<span class="line"><span>local bucket = redis.call("HMGET", KEYS[1], "tokens", "updated")</span></span>
<span class="line"><span>local tokens  = tonumber(bucket[1]) or capacity</span></span>
<span class="line"><span>local updated = tonumber(bucket[2]) or now</span></span>
<span class="line"><span></span></span>
<span class="line"><span>-- Refill for the time that passed, up to the capacity.</span></span>
<span class="line"><span>tokens = math.min(capacity, tokens + (now - updated) / 1000 * rate)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>local allowed = tokens >= 1</span></span>
<span class="line"><span>if allowed then tokens = tokens - 1 end</span></span>
<span class="line"><span></span></span>
<span class="line"><span>redis.call("HSET", KEYS[1], "tokens", tokens, "updated", now)</span></span>
<span class="line"><span>redis.call("PEXPIRE", KEYS[1], math.ceil(capacity / rate * 1000))</span></span>
<span class="line"><span>return { allowed and 1 or 0, math.floor(tokens) }</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The expiry is the time a bucket takes to fill up again: after that, a missing bucket and a full one are the same, so idle clients cost no memory.</p>
<p>Pass <code>now</code> from the application servers only if their clocks are in sync. Otherwise, read Redis&#39;s own clock with <code>redis.call(&quot;TIME&quot;)</code> inside the script, so every server agrees on what time it is.</p>
<h2 id="the-filter-in-the-application">The Filter in the Application</h2>
<p>The limiter runs before any business code. In Spring, a filter does it:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Component</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">public</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> class</span><span style="color:#953800;--shiki-dark:#FFA657"> RateLimitFilter</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> extends</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> OncePerRequestFilter</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    private</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> final</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> RateLimiter</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> limiter;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    public</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> RateLimitFilter</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(RateLimiter </span><span style="color:#953800;--shiki-dark:#FFA657">limiter</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">        this</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">.limiter </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> limiter;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Override</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    protected</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> void</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> doFilterInternal</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(HttpServletRequest </span><span style="color:#953800;--shiki-dark:#FFA657">request</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                                    HttpServletResponse </span><span style="color:#953800;--shiki-dark:#FFA657">response</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                                    FilterChain </span><span style="color:#953800;--shiki-dark:#FFA657">chain</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">            throws</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ServletException, IOException {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        String</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> apiKey</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> request.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getHeader</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"X-Api-Key"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        Decision</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> decision</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> limiter.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">tryAcquire</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(apiKey);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        response.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">setHeader</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"RateLimit-Limit"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"100"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        response.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">setHeader</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"RateLimit-Remaining"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                String.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">valueOf</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(decision.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">remaining</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()));</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">!</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">decision.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">allowed</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            response.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">setStatus</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">429</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">            response.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">setHeader</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Retry-After"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">                    String.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">valueOf</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(decision.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">retryAfterSeconds</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">()));</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">            return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        chain.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">doFilter</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(request, response);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Tell clients where they stand: <code>429 Too Many Requests</code> with a <code>Retry-After</code> header saying how many seconds to wait, and <code>RateLimit-*</code> headers on every response so well-behaved clients can slow down before they hit the wall.</p>
<h2 id="design-decisions-interviewers-ask-about">Design Decisions Interviewers Ask About</h2>
<p><strong>What do you limit by?</strong> An API key or a user id is the fairest. Limiting by IP address is the fallback for anonymous traffic, but many users can share one address behind a company proxy or a mobile carrier, and one attacker can use many addresses. Often you combine them: a per-key limit for normal use, and a per-IP limit on the login endpoint against brute force.</p>
<p><strong>Where does it run?</strong> At the <strong>API gateway</strong> or load balancer, it stops abuse before it costs you anything, and every service gets it for free. In the <strong>application</strong>, it can use business knowledge, like a stricter limit for the free plan or for an expensive endpoint. Large systems do both: a coarse limit at the edge, finer ones inside.</p>
<p><strong>Different limits for different things.</strong> Real APIs have several rules at once: per second and per day, per endpoint, per plan. Each rule is one more counter, checked in the same script.</p>
<p><strong>What if Redis is down?</strong> You must choose:</p>
<ul>
<li><strong>Fail open:</strong> allow every request. The API stays up, unprotected for a while. Usually the right choice for a public API.</li>
<li><strong>Fail closed:</strong> reject every request. Safer for something like a login endpoint under attack, but Redis&#39;s outage becomes your outage.</li>
</ul>
<p>Whatever you choose, give the Redis call a short timeout, a few milliseconds, so a slow Redis can&#39;t make every request slow.</p>
<p><strong>Latency on every request.</strong> One round trip to Redis per request is usually fine, around a millisecond in the same data center. At very high traffic, each server can also keep a small local limit, or take tokens from Redis in batches of 10, trading a little accuracy for far fewer calls.</p>
<p><strong>Hot keys.</strong> One huge client can make one Redis key very busy. Redis Cluster spreads different keys across nodes, but a single key always lives on one node. For a giant client, split its limit across a few keys and pick one at random.</p>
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
<td>Requests spread over 10 servers</td>
<td>All servers count in the same Redis key</td>
<td>100 a minute in total, not 1,000</td>
</tr>
<tr>
<td>Two servers check the same client at once</td>
<td><code>INCR</code> or the Lua script is atomic</td>
<td>No request slips through</td>
</tr>
<tr>
<td>A burst at the end and start of a window</td>
<td>The token bucket or sliding window counter has no reset moment</td>
<td>No 2× burst</td>
</tr>
<tr>
<td>Server clocks drift apart</td>
<td>The script reads Redis&#39;s own clock</td>
<td>Every server agrees</td>
</tr>
<tr>
<td>A client goes quiet</td>
<td>Its key expires</td>
<td>No memory used for idle clients</td>
</tr>
<tr>
<td>Redis is slow or down</td>
<td>A short timeout, then fail open (or closed for sensitive endpoints)</td>
<td>The API stays up, or stays protected</td>
</tr>
<tr>
<td>A client hits the limit</td>
<td><code>429</code> with <code>Retry-After</code> and <code>RateLimit-*</code> headers</td>
<td>It knows when to try again</td>
</tr>
</tbody></table>
</div>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>Pick the algorithm: a <strong>token bucket</strong> to allow short bursts around a steady rate, or a <strong>sliding window counter</strong> for a strict &quot;N in any minute&quot;.</li>
<li>Keep the counters in <strong>Redis</strong>, shared by every server, with an expiry so idle clients cost nothing.</li>
<li>Make the check and the update <strong>atomic</strong>: <code>INCR</code> for a fixed window, a <strong>Lua script</strong> for a token bucket. Never read, then write.</li>
<li>Run it <strong>first</strong>, in a filter or at the gateway, and answer <code>429</code> with <code>Retry-After</code> and <code>RateLimit-*</code> headers.</li>
<li>Decide what happens when Redis fails, <strong>open or closed</strong>, and keep its timeout short.</li>
</ol>
`,headings:[{id:`the-naive-version`,text:`The Naive Version`},{id:`the-algorithms`,text:`The Algorithms`},{id:`where-the-count-lives-a-shared-store`,text:`Where the Count Lives: a Shared Store`},{id:`the-filter-in-the-application`,text:`The Filter in the Application`},{id:`design-decisions-interviewers-ask-about`,text:`Design Decisions Interviewers Ask About`},{id:`every-failure-and-what-happens`,text:`Every Failure, and What Happens`},{id:`the-answer-in-short`,text:`The Answer in Short`}],article:{urlPath:`/blog/system-design/rate-limiter/`,date:`2026-11-16`}})})}));