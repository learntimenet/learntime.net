import{j as e,t}from"./LoaderHider-V1FelGKi.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./LearningPathPage-C4PjNpEx.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{path:{slug:`ai-engineering`,name:`AI Engineering`,description:`A step-by-step AI engineer roadmap for developers: Python, how LLMs work, prompts, model APIs, embeddings and RAG, AI agents and MCP, evaluation, security and interview questions.`,keywords:`ai engineer roadmap, learn ai engineering, how to become an ai engineer, ai engineering roadmap, generative ai roadmap, llm engineer roadmap, learn llm, learn rag, learn ai agents, model context protocol, ai engineer interview questions`,level:`Intermediate`,added:`2027-01-01`,prerequisites:`You can write loops, conditions and functions in any language. You don't need machine learning or advanced math: this path is about building apps with existing models, not training new ones.`,accentClassName:`bg-fuchsia-500`,stages:[{title:`Python and APIs`,description:`An AI app is mostly normal software: code that calls an API and handles the answer. Python is the most common language for it, so start there.`,steps:[{id:`python-playground`,href:`/playgrounds/python/`,url:`/learning-paths/ai-engineering/python-playground/`,note:`Write Python in your browser and solve the exercises. Text, lists and dicts matter most here, because prompts and model answers are made of them.`,minutes:60,title:`Python Playground`,kind:`Playground`},{id:`python-quiz`,href:`/quiz/python/`,url:`/learning-paths/ai-engineering/python-quiz/`,note:`Check your Python before you go on. Read the explanation of every question you miss.`,minutes:20,title:`Python Quiz`,kind:`Quiz`},{id:`numpy-playground`,href:`/playgrounds/numpy/`,url:`/learning-paths/ai-engineering/numpy-playground/`,note:`Models turn text into arrays of numbers, and NumPy is how Python works with them. Learn shapes, axes and broadcasting with exercises that run in your browser.`,minutes:45,title:`NumPy Playground`,kind:`Playground`},{id:`git-playground`,href:`/playgrounds/git/`,url:`/learning-paths/ai-engineering/git-playground/`,note:`You'll change prompts as often as code. Learn to save each version, compare two of them, and go back.`,minutes:40,title:`Git Playground`,kind:`Playground`},{id:`rest-api-design-best-practices`,href:`/blog/web/rest-api-design-best-practices/`,url:`/learning-paths/ai-engineering/rest-api-design-best-practices/`,note:"You reach most models through an HTTP API. Learn how methods, URLs and status codes work, so that a `400` or a `429` tells you something.",minutes:30,title:`REST API Design: 10 Rules That Age Well`,kind:`Article`},{id:`calling-web-apis-from-python-with-requests`,href:`#coming-soon-calling-web-apis-from-python-with-requests`,url:`/learning-paths/ai-engineering/calling-web-apis-from-python-with-requests/`,note:`Send a POST request with a JSON body, read the answer, and handle timeouts and error status codes. Every model call works this way.`,minutes:40,title:`Calling Web APIs from Python with requests`,kind:`Coming soon`,comingSoon:!0}]},{title:`Language Models and Prompts`,description:`Learn what a model does with your text, why it can be wrong and sound sure, and how to ask for what you need.`,steps:[{id:`how-large-language-models-work-tokens-context-window-and-temperature`,href:`#coming-soon-how-large-language-models-work-tokens-context-window-and-temperature`,url:`/learning-paths/ai-engineering/how-large-language-models-work-tokens-context-window-and-temperature/`,note:`A model writes one token at a time, and only sees what fits in its context window. These two facts explain most of its limits, and your bill.`,minutes:45,title:`How Large Language Models Work: Tokens, Context Window and Temperature`,kind:`Coming soon`,comingSoon:!0},{id:`claude-certified-associate-foundations-study-guide`,href:`/blog/essentials/claude-certified-associate-foundations-study-guide/`,url:`/learning-paths/ai-engineering/claude-certified-associate-foundations-study-guide/`,note:`Read the domains on prompting and on checking the output, even if you don't take the exam. The advice works with any model: give context, show examples, and ask for sources.`,minutes:45,title:`Claude Certified Associate (Foundations): A Study Guide`,kind:`Article`},{id:`prompt-engineering-for-developers-instructions-examples-and-json-output`,href:`#coming-soon-prompt-engineering-for-developers-instructions-examples-and-json-output`,url:`/learning-paths/ai-engineering/prompt-engineering-for-developers-instructions-examples-and-json-output/`,note:`In an app, your code reads the answer. Learn to separate instructions from data, and to get JSON that matches a schema every time.`,minutes:45,title:`Prompt Engineering for Developers: Instructions, Examples and JSON Output`,kind:`Coming soon`,comingSoon:!0}]},{title:`Call a Model from Your Code`,description:`Move from a chat window to an app: send a request, stream the answer, handle errors and keep the cost low.`,steps:[{id:`build-your-first-llm-app-in-python-a-chat-with-memory-and-streaming`,href:`#coming-soon-build-your-first-llm-app-in-python-a-chat-with-memory-and-streaming`,url:`/learning-paths/ai-engineering/build-your-first-llm-app-in-python-a-chat-with-memory-and-streaming/`,note:`The model doesn't remember your last message: your app sends the conversation again each time. Build a small chat to see it happen.`,minutes:60,title:`Build Your First LLM App in Python: a Chat with Memory and Streaming`,kind:`Coming soon`,comingSoon:!0},{id:`amazon-bedrock-for-developers`,href:`/blog/aws/amazon-bedrock-for-developers/`,url:`/learning-paths/ai-engineering/amazon-bedrock-for-developers/`,note:`A real model API from start to end: the first call, streaming, tool use, errors and ways to pay less. The code is for AWS, but other providers use the same ideas.`,minutes:40,title:`Amazon Bedrock for Developers: Converse, Streaming, Tools and Knowledge Bases`,kind:`Article`},{id:`websockets-explained`,href:`/blog/web/websockets-explained/`,url:`/learning-paths/ai-engineering/websockets-explained/`,note:`Users don't want to wait 20 seconds in front of an empty screen. Compare WebSockets with Server-Sent Events, a simple way to show an answer while the model writes it.`,minutes:30,title:`WebSockets Explained, Step by Step`,kind:`Article`},{id:`rate-limiter`,href:`/blog/system-design/rate-limiter/`,url:`/learning-paths/ai-engineering/rate-limiter/`,note:`Each model call costs money, and providers limit how many you can make. Learn how a limit works, then put one on your own users.`,minutes:35,title:`Design a Rate Limiter for an API`,kind:`Article`}]},{title:`RAG: Answers from Your Data`,description:`A model doesn't know your documents. RAG (retrieval-augmented generation) finds the useful passages first, then gives them to the model with the question.`,steps:[{id:`embeddings-and-vector-search-explained-with-examples`,href:`#coming-soon-embeddings-and-vector-search-explained-with-examples`,url:`/learning-paths/ai-engineering/embeddings-and-vector-search-explained-with-examples/`,note:`An embedding turns a text into numbers that stand for its meaning. That's how a search for "refund" can find a page that only says "money back".`,minutes:40,title:`Embeddings and Vector Search, Explained with Examples`,kind:`Coming soon`,comingSoon:!0},{id:`sql-playground`,href:`/playgrounds/sql/`,url:`/learning-paths/ai-engineering/sql-playground/`,note:`Your documents, users and past chats live in a database. Practice the queries you need to find and filter them.`,minutes:45,title:`SQL Playground`,kind:`Playground`},{id:`database-indexes-explained`,href:`/blog/databases/database-indexes-explained/`,url:`/learning-paths/ai-engineering/database-indexes-explained/`,note:`Without an index, a search reads every row. See how an index avoids that: a vector index has the same goal, for embeddings.`,minutes:30,title:`Database Indexes Explained`,kind:`Article`},{id:`build-a-rag-app-step-by-step-chunks-search-and-sources`,href:`#coming-soon-build-a-rag-app-step-by-step-chunks-search-and-sources`,url:`/learning-paths/ai-engineering/build-a-rag-app-step-by-step-chunks-search-and-sources/`,note:`Cut documents into chunks, find the closest ones, and make the model answer with its sources. It's one of the most useful projects to show an employer.`,minutes:90,title:`Build a RAG App Step by Step: Chunks, Search and Sources`,kind:`Coming soon`,comingSoon:!0}]},{title:`Agents and Tools`,description:`An agent is a model in a loop: it chooses a tool, looks at the result, and chooses again until the task is done.`,steps:[{id:`build-an-ai-agent-from-scratch-in-python`,href:`#coming-soon-build-an-ai-agent-from-scratch-in-python`,url:`/learning-paths/ai-engineering/build-an-ai-agent-from-scratch-in-python/`,note:`Write the loop yourself, without a framework: the model asks for a tool, your code runs it, and the result goes back to the model.`,minutes:75,title:`Build an AI Agent from Scratch in Python`,kind:`Coming soon`,comingSoon:!0},{id:`the-model-context-protocol-mcp-explained`,href:`#coming-soon-the-model-context-protocol-mcp-explained`,url:`/learning-paths/ai-engineering/the-model-context-protocol-mcp-explained/`,note:`MCP is a standard way to connect an AI app to tools and data. Write one server, and every app that supports MCP can use it.`,minutes:40,title:`The Model Context Protocol (MCP), Explained`,kind:`Coming soon`,comingSoon:!0},{id:`kiro-explained`,href:`/blog/aws/kiro-explained/`,url:`/learning-paths/ai-engineering/kiro-explained/`,note:`Look at a coding agent from the inside: written specs, rules for the project, hooks and MCP servers. Other coding tools have similar parts.`,minutes:30,title:`Kiro Explained: Specs, Steering, Hooks and MCP on AWS`,kind:`Article`},{id:`amazon-bedrock-agentcore-explained`,href:`/blog/aws/amazon-bedrock-agentcore-explained/`,url:`/learning-paths/ai-engineering/amazon-bedrock-agentcore-explained/`,note:`A loop on your laptop is easy. See what changes with thousands of users: separate sessions, memory, access rights and logs.`,minutes:35,title:`Amazon Bedrock AgentCore Explained: Running AI Agents in Production`,kind:`Article`},{id:`github-agent-host-protocol`,href:`/blog/system-design/github-agent-host-protocol/`,url:`/learning-paths/ai-engineering/github-agent-host-protocol/`,note:`An agent can work for hours, longer than you keep your editor open. See how GitHub keeps the session alive and lets several devices follow it.`,minutes:25,title:`GitHub's Agent Host Protocol: Agent Sessions That Follow You Across Devices`,kind:`Article`}]},{title:`Test, Secure and Ship`,description:`A demo that works once isn't a product. Measure the quality, protect your users and your keys, then put the app online.`,steps:[{id:`uber-agent-skills-evals`,href:`/blog/essentials/uber-agent-skills-evals/`,url:`/learning-paths/ai-engineering/uber-agent-skills-evals/`,note:`An eval is a test for AI output: real tasks, a clear idea of a good answer, and a score for each version. Start with 20 tasks, not 2,000.`,minutes:25,title:`How Uber Tests Thousands of AI Agent Skills, and What You Can Copy`,kind:`Article`},{id:`securing-ai-services-bedrock`,href:`/blog/aws/securing-ai-services-bedrock/`,url:`/learning-paths/ai-engineering/securing-ai-services-bedrock/`,note:`Prompt injection is when a text tells your model to ignore your rules. Learn to limit what the model can do, instead of hoping it will refuse.`,minutes:35,title:`Securing AI Services in Your App: Amazon Bedrock, Guardrails and Prompt Injection`,kind:`Article`},{id:`gitleaks-explained`,href:`/blog/essentials/gitleaks-explained/`,url:`/learning-paths/ai-engineering/gitleaks-explained/`,note:`A leaked model API key can cost you a lot of money. Find keys in your code before you push them.`,minutes:25,title:`Gitleaks Explained: Find Secrets in Your Git Repository`,kind:`Article`},{id:`caching-without-stale-data`,href:`/blog/system-design/caching-without-stale-data/`,url:`/learning-paths/ai-engineering/caching-without-stale-data/`,note:`Many users ask the same questions. A saved answer is fast and costs almost nothing, as long as you know when it's out of date.`,minutes:35,title:`Add a Cache Without Serving Stale Data`,kind:`Article`},{id:`docker-quiz`,href:`/quiz/docker/`,url:`/learning-paths/ai-engineering/docker-quiz/`,note:`Most AI apps are deployed in containers, like any other backend. Check that you know images, ports and volumes.`,minutes:20,title:`Docker Quiz`,kind:`Quiz`}]},{title:`Get Ready for Interviews`,description:`Review what you learned, then practice explaining it out loud with short, clear answers.`,steps:[{id:`aws-ai-services-quiz`,href:`/quiz/aws-ai-services/`,url:`/learning-paths/ai-engineering/aws-ai-services-quiz/`,note:`Real situations with models and agents on AWS: slow answers, limits, missing documents and tool calls. It shows which stage to read again.`,minutes:20,title:`AWS AI Services and Kiro Quiz (DVA-C03)`,kind:`Quiz`},{id:`generative-ai-interview-questions`,href:`/interview/generative-ai/`,url:`/learning-paths/ai-engineering/generative-ai-interview-questions/`,note:`Tokens, RAG, fine-tuning, agents, evaluation and prompt injection: the questions asked for AI engineer jobs, with short and long answers.`,minutes:90,title:`Generative AI interview questions`,kind:`Interview questions`},{id:`machine-learning-interview-questions`,href:`/interview/machine-learning/`,url:`/learning-paths/ai-engineering/machine-learning-interview-questions/`,note:`Overfitting, data leakage, precision and recall, neural networks and drift: the classic questions that still come up in AI interviews. Start with the junior ones.`,minutes:90,title:`Machine Learning interview questions`,kind:`Interview questions`},{id:`python-interview-questions`,href:`/interview/python/`,url:`/learning-paths/ai-engineering/python-interview-questions/`,note:`AI engineer interviews often include a Python part. Practice the language questions too, not only the AI ones.`,minutes:90,title:`Python interview questions`,kind:`Interview questions`},{id:`how-to-approach-a-system-design-interview`,href:`/blog/architecture/how-to-approach-a-system-design-interview/`,url:`/learning-paths/ai-engineering/how-to-approach-a-system-design-interview/`,note:`"Design a support chatbot for our documents" is a system design question. Learn a method to answer it calmly, from the needs to the limits.`,minutes:40,title:`How to Approach a System Design Interview`,kind:`Article`}]}]},stepId:`websockets-explained`,html:`<p>A chat message should show up the moment it&#39;s sent. A stock price should move as it changes. A multiplayer game can&#39;t wait for you to refresh. Plain HTTP is bad at this: the browser asks, the server answers, and then the server has no way to speak until the browser asks again. <strong>WebSockets</strong> fix that. They turn one HTTP request into a long-lived, two-way connection, where both sides can send messages at any time.</p>
<h2 id="the-problem-with-plain-http">The Problem With Plain HTTP</h2>
<p>HTTP is request and response. The client always speaks first. That&#39;s fine for loading a page, but for live data the server needs to push, and over the years people found workarounds:</p>
<ul>
<li><strong>Polling</strong>: the browser asks &quot;anything new?&quot; every few seconds. Simple, but most answers are &quot;no&quot;, each one is a full HTTP request with headers, and a message can wait up to one interval before you see it.</li>
<li><strong>Long polling</strong>: the browser asks, and the server holds the request open until it has something to say, then answers. The browser asks again right away. Faster, but every message still costs a new request.</li>
</ul>
<p>Both work, and both waste requests and add delay. WebSockets keep one connection open instead, so a message costs a few bytes and arrives as soon as it&#39;s sent.</p>
<h2 id="the-handshake-http-upgrades-itself">The Handshake: HTTP Upgrades Itself</h2>
<p>A WebSocket starts life as a normal HTTP/1.1 request. The client asks the server to switch protocols:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>GET / HTTP/1.1</span></span>
<span class="line"><span>Host: echo.websocket.org</span></span>
<span class="line"><span>Upgrade: websocket</span></span>
<span class="line"><span>Connection: Upgrade</span></span>
<span class="line"><span>Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==</span></span>
<span class="line"><span>Sec-WebSocket-Version: 13</span></span>
<span class="line"><span>Origin: https://learntime.net</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>If the server agrees, it answers with status <strong>101 Switching Protocols</strong>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>HTTP/1.1 101 Switching Protocols</span></span>
<span class="line"><span>Upgrade: websocket</span></span>
<span class="line"><span>Connection: Upgrade</span></span>
<span class="line"><span>Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>From that moment, the same TCP connection stops speaking HTTP. It carries WebSocket frames, in both directions, until one side closes it.</p>
<p><code>Sec-WebSocket-Key</code> is a random value from the client. The server appends a fixed string from the spec (RFC 6455) to it, hashes the result with SHA-1 and sends it back base64-encoded as <code>Sec-WebSocket-Accept</code>. This isn&#39;t security: it only proves the server really understood the WebSocket request, so a cache or an old server can&#39;t accept it by accident.</p>
<p>Because the handshake is HTTP, WebSockets use the usual ports and pass through most proxies and firewalls:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>URL scheme</th>
<th>Runs over</th>
<th>Default port</th>
</tr>
</thead>
<tbody><tr>
<td><code>ws://</code></td>
<td>Plain TCP</td>
<td>80</td>
</tr>
<tr>
<td><code>wss://</code></td>
<td>TLS, like HTTPS</td>
<td>443</td>
</tr>
</tbody></table>
</div>
<p>Use <code>wss://</code> in production. It&#39;s encrypted, and proxies on the way are much less likely to break a connection they can&#39;t read.</p>
<h2 id="try-it-from-a-terminal">Try It From a Terminal</h2>
<p><code>wscat</code> is a small command-line WebSocket client (<code>npm install -g wscat</code>, or <code>npx wscat</code> without installing). <code>wss://echo.websocket.org</code> is a free public echo server: it sends back every message you send it.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>$ wscat -c wss://echo.websocket.org</span></span>
<span class="line"><span>Connected (press CTRL+C to quit)</span></span>
<span class="line"><span>&#x3C; Request served by 7811941c69e658</span></span>
<span class="line"><span>> hello</span></span>
<span class="line"><span>&#x3C; hello</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>&gt;</code> is what you typed, <code>&lt;</code> is what the server sent. The first message is a greeting from the server (the id changes every time), then your <code>hello</code> comes straight back over the same connection, with no new request.</p>
<p>To see the handshake itself, send the upgrade request with <code>curl</code> and watch the answer:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">curl</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -i</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -N</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> --http1.1</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -H</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Connection: Upgrade"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -H</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Upgrade: websocket"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -H</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Sec-WebSocket-Version: 13"</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">  -H</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ=="</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> \\</span></span>
<span class="line"><span style="color:#0A3069;--shiki-dark:#A5D6FF">  https://echo.websocket.org</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The first line of the answer is <code>HTTP/1.1 101 Switching Protocols</code>, followed by <code>Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=</code>, the same value as above, because it only depends on the key. Press Ctrl+C to stop: <code>curl</code> can&#39;t speak WebSocket frames after that.</p>
<h2 id="frames-messages-after-the-handshake">Frames: Messages After the Handshake</h2>
<p>After the upgrade, data travels in <strong>frames</strong>. Each frame has a small header (2 to 14 bytes) and a payload. The header says what kind of frame it is:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Frame</th>
<th>Used for</th>
</tr>
</thead>
<tbody><tr>
<td>Text</td>
<td>A UTF-8 message, often JSON</td>
</tr>
<tr>
<td>Binary</td>
<td>Raw bytes: images, audio, game state</td>
</tr>
<tr>
<td>Ping / Pong</td>
<td>&quot;Are you still there?&quot; and the answer</td>
</tr>
<tr>
<td>Close</td>
<td>Ending the connection, with a code and a reason</td>
</tr>
</tbody></table>
</div>
<p>Compare that with HTTP, where every request carries a request line and headers that are often hundreds of bytes. On a WebSocket, a small chat message is a few bytes of header plus the text.</p>
<p>Two details worth knowing:</p>
<ul>
<li>Frames from the browser to the server are <strong>masked</strong> with a random 4-byte key. That protects old proxies from being tricked into caching fake responses. Your code never sees it: the browser and the server library handle it.</li>
<li>WebSockets give you <strong>messages</strong>, not a byte stream. If you send one message, the other side receives one message, even if it was split into several frames on the way.</li>
</ul>
<h2 id="using-websockets-in-the-browser">Using WebSockets in the Browser</h2>
<p>Every modern browser has a <code>WebSocket</code> class:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> socket</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> WebSocket</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"wss://echo.websocket.org"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">socket.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">addEventListener</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"open"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, () </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  socket.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">send</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"hello"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">socket.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">addEventListener</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"message"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, (</span><span style="color:#953800;--shiki-dark:#FFA657">event</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  console.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">log</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Received:"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, event.data);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">socket.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">addEventListener</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"close"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, (</span><span style="color:#953800;--shiki-dark:#FFA657">event</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  console.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">log</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"Closed with code"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, event.code);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Paste it into your browser&#39;s console: you&#39;ll see the server&#39;s greeting, then <code>Received: hello</code>. Four events cover almost everything: <code>open</code>, <code>message</code>, <code>error</code> and <code>close</code>. <code>send()</code> takes a string, a <code>Blob</code> or an <code>ArrayBuffer</code>. WebSockets have no built-in message types or replies, so most apps send JSON with a <code>type</code> field and agree on the format themselves.</p>
<h2 id="a-small-server-in-node-js">A Small Server in Node.js</h2>
<p>Node.js doesn&#39;t ship a WebSocket server, so most projects use the <code>ws</code> package (<code>npm install ws</code>). Here&#39;s a tiny chat server that sends every message to everyone connected:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> WebSocket, { WebSocketServer } </span><span style="color:#CF222E;--shiki-dark:#FF7B72">from</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "ws"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> server</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> WebSocketServer</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({ port: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">8080</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> });</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">server.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">on</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"connection"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, (</span><span style="color:#953800;--shiki-dark:#FFA657">socket</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  socket.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">on</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"message"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, (</span><span style="color:#953800;--shiki-dark:#FFA657">data</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    for</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> client</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> of</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> server.clients) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">      if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (client.readyState </span><span style="color:#CF222E;--shiki-dark:#FF7B72">===</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> WebSocket.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">OPEN</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">        client.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">send</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(data.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">toString</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">());</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  });</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Open two browser tabs, connect both to <code>ws://localhost:8080</code>, and a message sent from one appears in the other. Other stacks have the same building blocks: Spring has WebSocket support (often with STOMP on top), Python has <code>websockets</code>, Go has <code>gorilla/websocket</code> and <code>coder/websocket</code>.</p>
<h2 id="websockets-vs-polling-vs-server-sent-events">WebSockets vs Polling vs Server-Sent Events</h2>
<p>WebSockets aren&#39;t the only way to push data. <strong>Server-Sent Events</strong> (SSE) keep an HTTP response open and let the server stream text events down it, with the browser&#39;s <code>EventSource</code> class. It&#39;s one-way: server to client.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Approach</th>
<th>Direction</th>
<th>Connection</th>
<th>Good for</th>
</tr>
</thead>
<tbody><tr>
<td>Polling</td>
<td>Client asks</td>
<td>New request each time</td>
<td>Rare updates, the simplest setup</td>
</tr>
<tr>
<td>Long polling</td>
<td>Server answers late</td>
<td>New request per message</td>
<td>Old clients, few messages</td>
</tr>
<tr>
<td>Server-Sent Events</td>
<td>Server to client</td>
<td>One HTTP response, open</td>
<td>Feeds, notifications, AI text streaming</td>
</tr>
<tr>
<td>WebSockets</td>
<td>Both ways</td>
<td>One upgraded connection</td>
<td>Chat, games, live editing, trading</td>
</tr>
</tbody></table>
</div>
<p>A good rule: if only the server needs to push, try SSE first. It&#39;s plain HTTP, reconnects by itself and works with your existing auth and proxies. Pick WebSockets when the client also sends often, or when you need binary data or very low delay both ways.</p>
<h2 id="what-goes-wrong-in-production">What Goes Wrong in Production</h2>
<p>WebSockets are easy to start and harder to run. These are the problems most teams hit:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>What goes wrong</th>
<th>What happens</th>
<th>Fix</th>
</tr>
</thead>
<tbody><tr>
<td>The connection drops</td>
<td>Wi-Fi changes, a laptop sleeps, a server restarts</td>
<td>Reconnect in the client, with a growing delay (backoff) and jitter</td>
</tr>
<tr>
<td>Idle connections are cut</td>
<td>Load balancers often close silent connections (often 60s)</td>
<td>Send ping/pong or a small heartbeat every 20 to 30 seconds</td>
</tr>
<tr>
<td>Many servers</td>
<td>A user on server A can&#39;t see messages sent on server B</td>
<td>Fan out through a pub/sub system like Redis or a message queue</td>
</tr>
<tr>
<td>No <code>Origin</code> check</td>
<td>Another site opens a socket with the user&#39;s cookies</td>
<td>Check the <code>Origin</code> header in the handshake; CORS doesn&#39;t apply here</td>
</tr>
<tr>
<td>Auth only at connect time</td>
<td>A logged-out user stays connected for hours</td>
<td>Check auth in the handshake, and close sockets on logout or expiry</td>
</tr>
<tr>
<td>Messages lost while disconnected</td>
<td>The client misses what was sent during the gap</td>
<td>Give messages ids, and let the client ask for what it missed</td>
</tr>
</tbody></table>
</div>
<p>One more point about authentication: the browser&#39;s <code>WebSocket</code> class can&#39;t set custom headers like <code>Authorization</code>. The usual options are a session cookie (with the <code>Origin</code> check above), or a short-lived token sent in the first message or in the URL. Tokens in URLs can end up in server logs, so keep them short-lived.</p>
<p>Each open WebSocket is also a connection your server keeps in memory. A modern server can hold tens of thousands of mostly idle connections, but plan for it: count connections, not requests, when you size servers.</p>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>A WebSocket is a long-lived, two-way connection between a client and a server.</li>
<li>It starts as an HTTP/1.1 request with <code>Upgrade: websocket</code>, and the server answers <code>101 Switching Protocols</code>.</li>
<li>After that, both sides send small frames (text, binary, ping/pong, close) over the same TCP connection.</li>
<li>Use <code>wss://</code> (over TLS, port 443) in production.</li>
<li>In the browser, use <code>new WebSocket(url)</code> with the <code>open</code>, <code>message</code> and <code>close</code> events; in Node.js, the <code>ws</code> package.</li>
<li>If only the server pushes, Server-Sent Events are often simpler; for two-way, low-delay traffic, use WebSockets.</li>
<li>In production, plan for reconnects, heartbeats, pub/sub across servers, and checking <code>Origin</code> and auth.</li>
</ol>
`,headings:[{id:`the-problem-with-plain-http`,text:`The Problem With Plain HTTP`},{id:`the-handshake-http-upgrades-itself`,text:`The Handshake: HTTP Upgrades Itself`},{id:`try-it-from-a-terminal`,text:`Try It From a Terminal`},{id:`frames-messages-after-the-handshake`,text:`Frames: Messages After the Handshake`},{id:`using-websockets-in-the-browser`,text:`Using WebSockets in the Browser`},{id:`a-small-server-in-node-js`,text:`A Small Server in Node.js`},{id:`websockets-vs-polling-vs-server-sent-events`,text:`WebSockets vs Polling vs Server-Sent Events`},{id:`what-goes-wrong-in-production`,text:`What Goes Wrong in Production`},{id:`the-answer-in-short`,text:`The Answer in Short`}],article:{urlPath:`/blog/web/websockets-explained/`,date:`2026-12-13`}})})}));