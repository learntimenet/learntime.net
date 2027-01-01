import{j as e,t}from"./LoaderHider-BZd0pg-V.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-D7AL8xC2.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Design a Chat System Like WhatsApp`,description:`Design real-time one-to-one and group chat for hundreds of millions of users. WebSocket gateways, message ordering, delivery receipts, offline users, group fan-out, presence and multiple devices.`,date:`2026-11-29`,urlPath:`/blog/system-design/chat-system/`,html:`<p>A classic design question that tests real-time connections, ordering and failure handling:</p>
<blockquote>
<p>Design a messaging app. Users send <strong>text messages</strong> to one person or to <strong>groups of up to 500 people</strong>. Messages arrive <strong>instantly</strong> when the receiver is online, and <strong>when they come back</strong> when they&#39;re offline. Show <strong>sent, delivered and read</strong> receipts. About <strong>500 million daily users</strong>, sending <strong>40 messages a day</strong> on average.</p>
</blockquote>
<h2 id="the-numbers-first">The Numbers First</h2>
<ul>
<li>500 million users × 40 messages is <strong>20 billion messages a day</strong>, about <strong>230,000 per second</strong> on average, and two or three times that at peak.</li>
<li>At 100 bytes of text and metadata each, that&#39;s <strong>2 TB a day</strong> of new messages, before replicas.</li>
<li>If 20% of users are connected at once, that&#39;s <strong>100 million open connections</strong>. A well-tuned server holds tens of thousands to a few hundred thousand; say 100,000. That&#39;s about <strong>1,000 connection servers</strong>.</li>
</ul>
<p>So: a huge number of long-lived connections, a heavy write load, and data that grows forever.</p>
<h2 id="the-naive-version">The Naive Version</h2>
<p>The app sends each message to an HTTP API that stores it in a database, and every client asks every few seconds &quot;anything new for me?&quot;:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>POST /messages            { to: "bob", text: "Hi" }</span></span>
<span class="line"><span>GET  /messages?since=...  every 3 seconds, from every client</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>It breaks quickly:</p>
<ul>
<li><strong>Not instant.</strong> A message waits up to 3 seconds, on average 1.5.</li>
<li><strong>Wasted load.</strong> 100 million clients polling every 3 seconds is 33 million requests per second, almost all answering &quot;nothing new&quot;.</li>
<li><strong>One database.</strong> 230,000 writes per second, growing forever, won&#39;t fit on one machine.</li>
<li><strong>No receipts, no presence.</strong> There&#39;s no channel for the server to tell a client anything.</li>
</ul>
<h2 id="the-design">The Design</h2>
<h3 id="1-keep-a-connection-open-websocket-gateways">1. Keep a Connection Open: WebSocket Gateways</h3>
<p>Each client opens one <strong>WebSocket</strong> to a <strong>gateway</strong> server and keeps it open. The server can now push messages the moment they arrive. A load balancer spreads new connections across the gateways.</p>
<p>Gateways do as little as possible: authenticate the connection, receive and send frames, and forward messages to the <strong>chat service</strong> behind them. Since they hold connections but no business logic, you can scale and restart them independently.</p>
<h3 id="2-know-where-each-user-is-the-session-registry">2. Know Where Each User Is: the Session Registry</h3>
<p>To deliver to Bob, the system must know which gateway holds Bob&#39;s connection. When a client connects, its gateway writes it into a <strong>session registry</strong>, usually Redis:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>session:bob  →  { device: "phone-1", gateway: "gw-417" }   (expires in 60 s, renewed by heartbeats)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The expiry cleans up after a gateway crashes: its entries vanish within a minute.</p>
<h3 id="3-send-a-message">3. Send a Message</h3>
<p>When Alice sends &quot;Hi&quot; to Bob:</p>
<ol>
<li>Alice&#39;s app creates a <strong>client message ID</strong> (a UUID) and sends the message to gateway <code>gw-12</code>.</li>
<li>The chat service gives it a <strong>sequence number</strong> within the conversation, and stores it.</li>
<li>Only after it&#39;s stored, the server acknowledges to Alice: one grey tick, <strong>sent</strong>.</li>
<li>The chat service looks up Bob in the registry, finds <code>gw-417</code>, and forwards the message there.</li>
<li><code>gw-417</code> pushes it down Bob&#39;s WebSocket. Bob&#39;s app acknowledges, and the server tells Alice: two ticks, <strong>delivered</strong>.</li>
<li>When Bob opens the chat, his app sends &quot;read up to sequence 42&quot;, and Alice sees <strong>read</strong>.</li>
</ol>
<p>Storing before acknowledging is the key rule: once Alice sees one tick, the message can&#39;t be lost.</p>
<h3 id="4-offline-users">4. Offline Users</h3>
<p>If Bob isn&#39;t in the registry, the message is already stored, so nothing is lost. The chat service sends a <strong>push notification</strong> through Apple&#39;s or Google&#39;s push service, so Bob&#39;s phone can show it.</p>
<p>When Bob&#39;s app reconnects, it tells the server the last sequence number it has for each conversation, and downloads everything after it. The same <strong>sync</strong> handles a flaky connection, a phone that was off for a week, and a new device.</p>
<h3 id="5-storage">5. Storage</h3>
<p>Messages are written constantly and read mostly by conversation, newest first. A wide-column store like Cassandra or ScyllaDB fits well:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">CREATE</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> TABLE</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> messages</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  conversation_id  </span><span style="color:#CF222E;--shiki-dark:#FF7B72">text</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  seq              </span><span style="color:#CF222E;--shiki-dark:#FF7B72">bigint</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  sender_id        </span><span style="color:#CF222E;--shiki-dark:#FF7B72">text</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  client_msg_id    uuid,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  body             </span><span style="color:#CF222E;--shiki-dark:#FF7B72">text</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  sent_at          </span><span style="color:#CF222E;--shiki-dark:#FF7B72">timestamp</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  PRIMARY KEY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ((conversation_id), seq)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">WITH</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> CLUSTERING </span><span style="color:#CF222E;--shiki-dark:#FF7B72">ORDER BY</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (seq </span><span style="color:#CF222E;--shiki-dark:#FF7B72">DESC</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><ul>
<li>The <strong>partition key</strong> <code>conversation_id</code> keeps a conversation together on a few nodes, and spreads conversations over the cluster.</li>
<li><strong>Clustering by <code>seq</code> descending</strong> makes &quot;the last 50 messages&quot; one fast read.</li>
<li>Very active group chats can be split further, by conversation and month, so no partition grows without limit.</li>
</ul>
<h3 id="6-ordering">6. Ordering</h3>
<p>Clocks on phones and servers disagree, so timestamps can&#39;t order messages. Instead, each conversation gets an increasing <strong>sequence number</strong>, given by the server when the message is stored. All participants then see the same order.</p>
<p>The simplest way to get one is to route every message of a conversation to the same chat-service instance (by hashing the conversation ID), which keeps a counter for it. A Redis <code>INCR</code> per conversation also works.</p>
<p>Ordering only matters <strong>within</strong> a conversation. There&#39;s no need for a global order across all chats, which would be a huge bottleneck.</p>
<h3 id="7-groups">7. Groups</h3>
<p>A message to a group of 300 is stored <strong>once</strong>, in the group&#39;s conversation. Then the chat service <strong>fans it out</strong>: it looks up the 300 members in the registry, groups them by gateway, and sends one batch to each gateway. Offline members get a push notification and catch up on sync.</p>
<p>With a limit of 500 members, fan-out on write is fine. Channels with millions of followers would need a different model, where readers fetch messages instead, like a news feed.</p>
<p>Put a queue, such as Kafka, between storing and fanning out, partitioned by conversation ID. Storing stays fast, the fan-out workers can fall behind briefly during a spike without losing anything, and the partition keeps each conversation&#39;s messages in order.</p>
<h3 id="8-presence-online-and-last-seen">8. Presence: &quot;Online&quot; and &quot;Last Seen&quot;</h3>
<p>Clients send a <strong>heartbeat</strong> every 30 seconds or so; the server stores <code>last_seen</code> with an expiry. No heartbeat for a minute means offline.</p>
<p>Don&#39;t push every status change to every contact: a user with 500 contacts going online and offline would cause a storm. Send presence only to people who currently have a chat open with that user, and let others fetch it when they open one.</p>
<h3 id="9-several-devices">9. Several Devices</h3>
<p>With a phone, a laptop and a tablet, the registry holds one entry per device, and a message is delivered to each. Each device keeps its own &quot;last sequence seen&quot; per conversation, so sync works per device. &quot;Read&quot; on one device is sent to the others, so they clear the unread count.</p>
<h2 id="duplicates-and-retries">Duplicates and Retries</h2>
<p>Networks drop acknowledgements. Alice&#39;s app didn&#39;t get &quot;sent&quot;, so it sends &quot;Hi&quot; again. Without care, Bob gets two.</p>
<p>The <strong>client message ID</strong> solves it: the server stores it with the message, and when the same ID arrives again for the same conversation, it returns the existing message and sequence number instead of storing a new one. On the other side, Bob&#39;s app also ignores a sequence number it already has. Delivery is <strong>at least once</strong> on the wire, and <strong>exactly once</strong> on screen.</p>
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
<td>A gateway crashes</td>
<td>Its clients reconnect to another gateway and sync</td>
<td>A few seconds of delay, no lost messages</td>
</tr>
<tr>
<td>The ack to the sender is lost</td>
<td>The app resends with the same client message ID</td>
<td>The server deduplicates; one message is shown</td>
</tr>
<tr>
<td>The receiver is offline</td>
<td>Message stays stored; a push notification is sent</td>
<td>Delivered on next sync</td>
</tr>
<tr>
<td>Registry entry is stale</td>
<td>Delivery to the old gateway fails</td>
<td>Treated as offline; synced on reconnect</td>
</tr>
<tr>
<td>Fan-out workers fall behind</td>
<td>Messages wait in Kafka, in order per conversation</td>
<td>Group messages arrive late, not lost</td>
</tr>
<tr>
<td>A storage node fails</td>
<td>Replicas (3 per partition) keep serving reads and writes</td>
<td>No visible effect</td>
</tr>
</tbody></table>
</div>
<h2 id="details-interviewers-ask-about">Details Interviewers Ask About</h2>
<ul>
<li><strong>End-to-end encryption.</strong> With a protocol like Signal&#39;s, each device has its own keys, and the server only stores and forwards encrypted bytes. It can&#39;t read, search or moderate content, and group messages are encrypted for each member&#39;s devices.</li>
<li><strong>Media.</strong> Photos and videos don&#39;t go through the WebSocket. The app uploads them to object storage (with a pre-signed URL), and the message carries only the link.</li>
<li><strong>How long to keep messages.</strong> Some apps keep everything on the server; WhatsApp-style apps keep messages only until delivered to all devices, and the history lives on the phones and in user backups. This choice changes storage size by orders of magnitude.</li>
<li><strong>Why WebSocket and not long polling.</strong> Both work; WebSocket has less overhead per message and carries both directions on one connection. Mobile apps often use a custom protocol over TCP or MQTT for the same reason.</li>
<li><strong>Deploying gateways.</strong> Restarting a gateway drops 100,000 connections at once. Drain them slowly, and make clients reconnect with random delays, so they don&#39;t all hit the next gateway at the same second.</li>
</ul>
<h2 id="the-answer-in-short">The Answer in Short</h2>
<ol>
<li>Keep one WebSocket per device to a stateless gateway, behind a load balancer.</li>
<li>Track which gateway each device is on in a registry with expiring entries.</li>
<li>Store each message before acknowledging it, with a sequence number per conversation.</li>
<li>Deliver to online devices through their gateway; send push notifications to offline ones.</li>
<li>Let clients sync by &quot;last sequence seen&quot;, for reconnects and new devices.</li>
<li>Store messages in a wide-column store, partitioned by conversation.</li>
<li>Fan out group messages through a queue partitioned by conversation.</li>
<li>Deduplicate retries with a client message ID, and keep presence updates small.</li>
</ol>
`,headings:[{id:`the-numbers-first`,text:`The Numbers First`},{id:`the-naive-version`,text:`The Naive Version`},{id:`the-design`,text:`The Design`},{id:`duplicates-and-retries`,text:`Duplicates and Retries`},{id:`every-failure-and-what-happens`,text:`Every Failure, and What Happens`},{id:`details-interviewers-ask-about`,text:`Details Interviewers Ask About`},{id:`the-answer-in-short`,text:`The Answer in Short`}],parents:[],related:[{title:`GitHub's Agent Host Protocol: Agent Sessions That Follow You Across Devices`,description:`Start a coding agent in your editor, check on it from your phone, approve its next step from the browser. How GitHub and Microsoft's open Agent Host Protocol does it, by moving the session out of the editor into a host that many clients attach to.`,date:`2026-11-27`,urlPath:`/blog/system-design/github-agent-host-protocol/`},{title:`Uber's Shard Manager: Balance the Load, Not the Shard Count`,description:`Giving every server the same number of shards doesn't give them the same load. How consistent hashing falls short, what a shard manager does instead, and how Uber's open-source Shard Manager cut its hottest hosts' CPU and its fleet size.`,date:`2026-11-27`,urlPath:`/blog/system-design/uber-shard-manager/`},{title:`Design a Notification System`,description:`Send push, email and SMS notifications for every service in a company, reliably and without spamming users. Queues per channel, retries without duplicates, user preferences, bursts of millions, and priorities.`,date:`2026-11-21`,urlPath:`/blog/system-design/notification-system/`},{title:`Design a URL Shortener`,description:`Turn long links into short codes and redirect millions of clicks a day, fast. Generate unique codes without collisions, cache the hot links, count clicks without slowing redirects, and choose between 301 and 302.`,date:`2026-11-21`,urlPath:`/blog/system-design/url-shortener/`}],relatedPages:[{title:`System design interview questions`,description:`Practice system design interview questions: a payment system, a rate limiter, notifications, a URL shortener, a chat application, and an e-commerce checkout.`,urlPath:`/interview/system-design/`},{title:`Kafka and messaging interview questions`,description:`Practice Kafka and messaging interview questions on Kafka vs RabbitMQ, consumer crashes and offsets, message ordering, and idempotency, with clear answers.`,urlPath:`/interview/kafka/`},{title:`TCP handshake visualizer`,description:`Watch a client and a server open a TCP connection with the three-way handshake, exchange data with sequence numbers, and close it with FIN and ACK.`,urlPath:`/visualizers/tcp-handshake/`}]}})})}));