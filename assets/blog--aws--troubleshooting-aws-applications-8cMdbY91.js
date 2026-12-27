import{A as e,t}from"./LoaderHider-C0H9JPCF.js";import{n,r}from"./cn-D8DQR1tP.js";import{t as i}from"./BlogArticlePage-Cw5Mp46Z.js";var a=r(),o=e(),s=n();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Troubleshooting AWS Applications: Error Codes, Failed Deployments and Health Checks`,description:`A method to find the root cause of a problem on AWS: read HTTP and SDK errors, tell permission from network problems, debug failed deployments and event flows, and design useful health checks.`,date:`2026-12-25`,urlPath:`/blog/aws/troubleshooting-aws-applications/`,html:`<p>Something is broken in production. The worst thing to do is to change three settings and see. A quarter of the exam&#39;s questions look like this, so learn a method: start from the symptom, let the error tell you where to look, change one thing.</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 221" width="964" style="min-width:694px" role="img" aria-label="From the symptom to the cause. What changed?: deployment, traffic, config. Where?: metrics, trace map. Why?: logs of that service. Roll back first: if users suffer. What changed? → Where?. Where? → Why?. Why? → Fix, then add an alarm. What changed? → Roll back first (just deployed)"><defs><marker id="arrow-from-the-symptom-to-the-cause" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 59H276" data-d="edge" marker-end="url(#arrow-from-the-symptom-to-the-cause)"/><path d="M436 59H528" data-d="edge" marker-end="url(#arrow-from-the-symptom-to-the-cause)"/><path d="M688 59H780" data-d="edge" marker-end="url(#arrow-from-the-symptom-to-the-cause)"/><path d="M104 94V142" data-d="edge" marker-end="url(#arrow-from-the-symptom-to-the-cause)"/><rect x="24" y="24" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="104" y="48" data-d="title">What changed?</text><text x="104" y="64" data-d="detail">deployment, traffic,</text><text x="104" y="79" data-d="detail">config</text><rect x="276" y="24" width="160" height="70" rx="12" data-d="box" data-tone="brand"/><text x="356" y="55.5" data-d="title">Where?</text><text x="356" y="71.5" data-d="detail">metrics, trace map</text><rect x="528" y="24" width="160" height="70" rx="12" data-d="box" data-tone="brand"/><text x="608" y="55.5" data-d="title">Why?</text><text x="608" y="71.5" data-d="detail">logs of that service</text><rect x="780" y="24" width="160" height="70" rx="12" data-d="box" data-tone="teal"/><text x="860" y="54" data-d="title">Fix, then add an</text><text x="860" y="72" data-d="title">alarm</text><rect x="24" y="142" width="160" height="55" rx="12" data-d="box" data-tone="coral"/><text x="104" y="166" data-d="title">Roll back first</text><text x="104" y="182" data-d="detail">if users suffer</text><text x="111" y="122" data-d="label-start">just deployed</text></svg></div><figcaption>From the symptom to the cause</figcaption></figure>
<h2 id="read-the-error-first">Read the Error First</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Error</th>
<th>Usual cause</th>
<th>Look at</th>
</tr>
</thead>
<tbody><tr>
<td><code>400 ValidationException</code></td>
<td>A bad request</td>
<td>The parameters you send</td>
</tr>
<tr>
<td><code>403 AccessDenied</code></td>
<td>A permission is missing, or a deny</td>
<td>IAM, resource policy, KMS key policy</td>
</tr>
<tr>
<td><code>403 SignatureDoesNotMatch</code></td>
<td>A wrong secret key, or a changed request</td>
<td>Credentials, presigned URL headers</td>
</tr>
<tr>
<td><code>403 ExpiredToken</code></td>
<td>Temporary credentials are too old</td>
<td>How the app refreshes them</td>
</tr>
<tr>
<td><code>404 ResourceNotFoundException</code></td>
<td>A wrong name, <strong>region</strong> or account</td>
<td>Client&#39;s region</td>
</tr>
<tr>
<td><code>429</code>, <code>ThrottlingException</code></td>
<td>Too many calls</td>
<td>Backoff, quotas</td>
</tr>
<tr>
<td><code>500</code>, <code>503</code></td>
<td>A problem on the service&#39;s side</td>
<td>Retry, AWS Health Dashboard</td>
</tr>
<tr>
<td><code>502</code> from API Gateway or ALB</td>
<td>The backend crashed or answered badly</td>
<td>The function&#39;s logs</td>
</tr>
<tr>
<td><code>504</code></td>
<td>The backend is too slow</td>
<td>Trace; integration timeout</td>
</tr>
</tbody></table>
</div>
<p>A rule that saves hours: <strong>an error that arrives fast is often a permission; a timeout is often the network.</strong></p>
<h2 id="permission-or-network">Permission or Network?</h2>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 278" width="712" style="min-width:513px" role="img" aria-label="A Lambda function can't reach the database: which one is it?. At once: AccessDenied. After a long wait: timeout. IAM: role, resource policy, KMS. Network: security groups, routes, NAT. Call fails → At once. Call fails → After a long wait. At once → IAM. After a long wait → Network"><defs><marker id="arrow-a-lambda-function-can-t-reach-the-database-which-one-is-it-" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 80H276" data-d="edge" marker-end="url(#arrow-a-lambda-function-can-t-reach-the-database-which-one-is-it-)"/><path d="M184 80H230V219H276" data-d="edge" marker-end="url(#arrow-a-lambda-function-can-t-reach-the-database-which-one-is-it-)"/><path d="M436 80H528" data-d="edge" marker-end="url(#arrow-a-lambda-function-can-t-reach-the-database-which-one-is-it-)"/><path d="M436 219H528" data-d="edge" marker-end="url(#arrow-a-lambda-function-can-t-reach-the-database-which-one-is-it-)"/><rect x="24" y="24" width="160" height="112" rx="12" data-d="box" data-tone="plain"/><text x="104" y="84" data-d="title">Call fails</text><rect x="276" y="24" width="160" height="112" rx="12" data-d="box" data-tone="brand"/><text x="356" y="76.5" data-d="title">At once</text><text x="356" y="92.5" data-d="detail">AccessDenied</text><rect x="276" y="184" width="160" height="70" rx="12" data-d="box" data-tone="brand"/><text x="356" y="215.5" data-d="title">After a long wait</text><text x="356" y="231.5" data-d="detail">timeout</text><rect x="528" y="24" width="160" height="112" rx="12" data-d="box" data-tone="plain"/><svg data-d="icon" x="591" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#dd344c" d="M0 0h64v64H0z"/><path fill="#fff" d="M12 47h40V18H12zm42-30v31a1 1 0 0 1-1 1H11a1 1 0 0 1-1-1V17a1 1 0 0 1 1-1h42a1 1 0 0 1 1 1M35 39h12v-2H35zm10-4h4v-2h-4zm-10 0h6v-2h-6zm-12.5 2.5a.5.5 0 1 0 1.002-.002.5.5 0 0 0-1.002.002m3 0a2.5 2.5 0 0 1-1.5 2.288V42h-2v-2.212a2.5 2.5 0 0 1-1.5-2.288c0-1.378 1.121-2.5 2.5-2.5s2.5 1.122 2.5 2.5M16 42.995 29.995 43l.001-2H27v-2h2.997l.001-2H27v-2h2.999L30 33.005 16.005 33zm2-11.994 10.001.003.001-5.004c0-1.024-.802-1.727-1.28-2.055-.875-.6-2.548-.945-3.72-.945H23c-2.127 0-4.997 1.232-4.998 3zm-3.707 13.7a1 1 0 0 1-.293-.707L14.005 32a1 1 0 0 1 1-1H16l.002-5c.001-3.089 3.874-5 6.998-5h.002c1.565 0 3.651.473 4.852 1.295 1.385.951 2.149 2.267 2.148 3.705l-.001 5.005.999.001a1 1 0 0 1 1 1L31.995 44a1 1 0 0 1-1 1L15 44.994a1 1 0 0 1-.707-.293M47 30h2v-2h-2zm-12 0h9v-2h-9z"/></g></svg><text x="608" y="90" data-d="title">IAM</text><text x="608" y="106" data-d="detail">role, resource policy,</text><text x="608" y="121" data-d="detail">KMS</text><rect x="528" y="184" width="160" height="70" rx="12" data-d="box" data-tone="plain"/><text x="608" y="208" data-d="title">Network</text><text x="608" y="224" data-d="detail">security groups,</text><text x="608" y="239" data-d="detail">routes, NAT</text></svg></div><figcaption>A Lambda function can't reach the database: which one is it?</figcaption></figure>
<p>For the network, follow the path in order:</p>
<ol>
<li>Is the function in the VPC, and in the right subnets?</li>
<li>Does the <strong>security group</strong> of the database accept the function&#39;s security group on this port? Security groups are stateful: the answer goes back by itself.</li>
<li>Do the <strong>network ACLs</strong> allow both directions? They are stateless, so the answer&#39;s ports must be open too.</li>
<li>For the internet: is there a route to a <strong>NAT gateway</strong>?</li>
</ol>
<p><strong>VPC Flow Logs</strong> show if packets were accepted or rejected, and <strong>Reachability Analyzer</strong> tells you what blocks a path.</p>
<h2 id="lambda">Lambda</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Symptom</th>
<th>Cause and cure</th>
</tr>
</thead>
<tbody><tr>
<td><code>Task timed out after 3.00 seconds</code></td>
<td>The default timeout is short; find the slow call, then raise it</td>
</tr>
<tr>
<td><code>Runtime exited … signal: killed</code></td>
<td>Out of memory: raise it</td>
</tr>
<tr>
<td><code>Unable to import module</code></td>
<td>A library is missing, or was built for another system or processor</td>
</tr>
<tr>
<td><code>429 TooManyRequestsException</code></td>
<td>Concurrency limit reached</td>
</tr>
<tr>
<td>No logs at all</td>
<td>The role can&#39;t write to CloudWatch Logs, or it was never invoked</td>
</tr>
<tr>
<td>It runs, but nobody gets the result</td>
<td>Asynchronous call failed: look at the DLQ or destination</td>
</tr>
</tbody></table>
</div>
<h2 id="events-that-disappear">Events That Disappear</h2>
<p>In an event-driven app, there&#39;s no error on a screen. Go through the chain and find the last step that worked:</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 290" width="964" style="min-width:694px" role="img" aria-label="Where did the event stop?. Source: was it sent?. Rule or filter: did it match?. Queue: age, in-flight count. Function: invoked? errors?. Dead-letter queue: look here. Source → Rule or filter. Rule or filter → Queue. Queue → Function. Queue → Dead-letter queue"><defs><marker id="arrow-where-did-the-event-stop-" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 72.5H276" data-d="edge" marker-end="url(#arrow-where-did-the-event-stop-)"/><path d="M436 72.5H528" data-d="edge" marker-end="url(#arrow-where-did-the-event-stop-)"/><path d="M688 72.5H780" data-d="edge" marker-end="url(#arrow-where-did-the-event-stop-)"/><path d="M608 121V169" data-d="edge" marker-end="url(#arrow-where-did-the-event-stop-)"/><rect x="24" y="24" width="160" height="97" rx="12" data-d="box" data-tone="plain"/><text x="104" y="69" data-d="title">Source</text><text x="104" y="85" data-d="detail">was it sent?</text><rect x="276" y="24" width="160" height="97" rx="12" data-d="box" data-tone="brand"/><svg data-d="icon" x="339" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#e7157b" d="M0 0h64v64H0z"/><path fill="#fff" d="M43.262 52c-1.566 0-2.84-1.264-2.84-2.818s1.274-2.818 2.84-2.818 2.839 1.264 2.839 2.818S44.827 52 43.26 52m-6.718-13H28.4l-4.072-7 4.072-7h8.144l4.072 7zM22.746 17.636c-1.566 0-2.84-1.264-2.84-2.818S21.18 12 22.746 12s2.84 1.264 2.84 2.818-1.275 2.818-2.84 2.818m20.516 26.728c-.542 0-1.055.109-1.543.272l-3.103-5.198 4.036-6.938c.18-.31.18-.69 0-1l-4.654-8c-.18-.31-.512-.5-.873-.5h-8.324l-2.777-4.651c.963-.881 1.576-2.132 1.576-3.531 0-2.656-2.177-4.818-4.854-4.818s-4.855 2.162-4.855 4.818c0 2.657 2.177 4.818 4.855 4.818.542 0 1.055-.109 1.542-.272l2.566 4.295-4.561 7.841c-.18.31-.18.69 0 1l4.653 8c.18.31.512.5.873.5h9.306c.026 0 .05-.008.075-.01l2.783 4.661c-.962.881-1.575 2.132-1.575 3.531 0 2.656 2.177 4.818 4.854 4.818s4.854-2.162 4.854-4.818c0-2.657-2.177-4.818-4.854-4.818m4.672-18.728c-1.566 0-2.84-1.264-2.84-2.818S46.367 20 47.933 20c1.564 0 2.839 1.264 2.839 2.818s-1.275 2.818-2.84 2.818m3.045.903c1.094-.884 1.809-2.214 1.809-3.721 0-2.656-2.177-4.818-4.854-4.818a4.8 4.8 0 0 0-1.8.353l-2.73-3.921c-.189-.27-.499-.432-.83-.432h-9.067v2h8.54l2.41 3.466a4.78 4.78 0 0 0-1.379 3.352c0 2.657 2.178 4.818 4.856 4.818.434 0 .848-.075 1.25-.182L51.83 32l-3.85 6.616 1.746 1 4.139-7.116c.18-.31.18-.69 0-1zM17.71 43.636c-1.566 0-2.84-1.264-2.84-2.818S16.142 38 17.708 38c1.564 0 2.839 1.264 2.839 2.818s-1.275 2.818-2.84 2.818m2.913 1.011c1.17-.88 1.94-2.261 1.94-3.829 0-2.656-2.177-4.818-4.854-4.818-.7 0-1.364.155-1.965.421L13.17 32l4.472-7.689-1.745-1-4.763 8.189c-.18.31-.18.69 0 1l2.974 5.114c-.771.854-1.256 1.969-1.256 3.204 0 2.657 2.178 4.818 4.855 4.818.368 0 .723-.048 1.066-.125l2.821 4.057c.189.27.498.432.83.432h9.067v-2h-8.537z"/></g></svg><text x="356" y="90" data-d="title">Rule or filter</text><text x="356" y="106" data-d="detail">did it match?</text><rect x="528" y="24" width="160" height="97" rx="12" data-d="box" data-tone="brand"/><svg data-d="icon" x="591" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#e7157b" d="M0 0h64v64H0z"/><path fill="#fff" d="m23.847 35.514 1.999-2.95a.98.98 0 0 0 .002-1.096l-2-2.976-1.665 1.092.96 1.429h-3.127v1.975h3.136l-.967 1.427zm17.996-.002 2-2.964a.98.98 0 0 0 0-1.096l-2-2.962-1.664 1.095.964 1.429h-3.131v1.975h3.13l-.963 1.427zM28.494 32c0 1.485-.232 2.896-.667 4.154a13.4 13.4 0 0 1 4.188-.654c1.44 0 2.879.218 4.188.654-.434-1.258-.667-2.669-.667-4.154 0-1.483.233-2.894.667-4.152-2.62.872-5.755.872-8.376 0 .435 1.258.667 2.669.667 4.152m-4.19 7.62a.98.98 0 0 1 0-1.397c1.372-1.356 2.19-3.682 2.19-6.223 0-2.539-.818-4.865-2.19-6.221a.98.98 0 0 1 0-1.397 1.007 1.007 0 0 1 1.413 0c2.942 2.907 9.654 2.907 12.597 0a1.007 1.007 0 0 1 1.414 0 .98.98 0 0 1 0 1.397c-1.373 1.356-2.193 3.682-2.193 6.221s.82 4.867 2.193 6.223a.98.98 0 0 1 0 1.397 1 1 0 0 1-.707.29 1 1 0 0 1-.707-.29c-2.943-2.907-9.655-2.907-12.597 0a1.007 1.007 0 0 1-1.414 0m26.969-9.357a2.5 2.5 0 0 0-1.764-.722 2.5 2.5 0 0 0-1.763.722 2.43 2.43 0 0 0-.731 1.741c0 .66.26 1.278.73 1.743a2.52 2.52 0 0 0 3.528 0 2.446 2.446 0 0 0 0-3.484m1.413 4.88a4.5 4.5 0 0 1-3.177 1.3 4.5 4.5 0 0 1-3.177-1.3 4.38 4.38 0 0 1-1.317-3.139c0-1.185.468-2.3 1.317-3.139a4.5 4.5 0 0 1 3.177-1.3c1.2 0 2.329.462 3.177 1.301a4.406 4.406 0 0 1 0 6.277M16.254 30.28a2.5 2.5 0 0 0-1.762-.721c-.667 0-1.293.256-1.765.72a2.447 2.447 0 0 0 0 3.486c.942.929 2.586.93 3.527 0a2.447 2.447 0 0 0 0-3.485m1.414 4.881a4.5 4.5 0 0 1-3.176 1.3 4.5 4.5 0 0 1-3.178-1.3 4.407 4.407 0 0 1 0-6.278 4.5 4.5 0 0 1 3.178-1.3c1.2 0 2.328.462 3.176 1.3a4.407 4.407 0 0 1 0 6.278m25.763 8.175c-6.329 6.253-16.627 6.253-22.956 0-1.634-1.614-2.651-3.275-3.513-5.732l-1.89.647c.968 2.762 2.125 4.64 3.99 6.481C22.616 48.245 27.284 50 31.952 50c4.67 0 9.338-1.755 12.892-5.268 1.989-1.964 3.22-3.904 4.111-6.485l-1.891-.64c-.788 2.279-1.874 3.991-3.633 5.729M16.96 26.399l-1.887-.649c.96-2.728 2.153-4.667 3.993-6.484 7.105-7.021 18.667-7.021 25.772 0 1.943 1.919 3.211 3.919 4.114 6.484l-1.887.649c-.81-2.3-1.899-4.016-3.64-5.737-6.327-6.25-16.62-6.25-22.946 0-1.633 1.614-2.653 3.277-3.519 5.737"/></g></svg><text x="608" y="90" data-d="title">Queue</text><text x="608" y="106" data-d="detail">age, in-flight count</text><rect x="780" y="24" width="160" height="97" rx="12" data-d="box" data-tone="plain"/><svg data-d="icon" x="843" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="M22.68 52h-9.106l10.264-21.59 4.562 9.451zm2.047-24.333a.99.99 0 0 0-.896-.564h-.003a.99.99 0 0 0-.896.569L11.097 52.569c-.147.31-.126.674.057.965.181.29.5.466.842.466H23.31a1 1 0 0 0 .9-.572l6.194-13.144a1 1 0 0 0-.005-.864zM51.008 52h-9.022L26.955 19.578a1 1 0 0 0-.903-.578h-5.924l.007-7h11.68l14.96 32.42c.163.354.516.58.904.58h3.33zm.996-9h-3.69l-14.96-32.42a1 1 0 0 0-.903-.58H19.14a1 1 0 0 0-.996.999l-.008 9A.993.993 0 0 0 19.131 21h6.286l15.03 32.422a1 1 0 0 0 .903.578h10.654c.55 0 .996-.448.996-1v-9c0-.552-.445-1-.996-1"/></g></svg><text x="860" y="90" data-d="title">Function</text><text x="860" y="106" data-d="detail">invoked? errors?</text><rect x="528" y="169" width="160" height="97" rx="12" data-d="box" data-tone="coral"/><svg data-d="icon" x="591" y="180" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#e7157b" d="M0 0h64v64H0z"/><path fill="#fff" d="m23.847 35.514 1.999-2.95a.98.98 0 0 0 .002-1.096l-2-2.976-1.665 1.092.96 1.429h-3.127v1.975h3.136l-.967 1.427zm17.996-.002 2-2.964a.98.98 0 0 0 0-1.096l-2-2.962-1.664 1.095.964 1.429h-3.131v1.975h3.13l-.963 1.427zM28.494 32c0 1.485-.232 2.896-.667 4.154a13.4 13.4 0 0 1 4.188-.654c1.44 0 2.879.218 4.188.654-.434-1.258-.667-2.669-.667-4.154 0-1.483.233-2.894.667-4.152-2.62.872-5.755.872-8.376 0 .435 1.258.667 2.669.667 4.152m-4.19 7.62a.98.98 0 0 1 0-1.397c1.372-1.356 2.19-3.682 2.19-6.223 0-2.539-.818-4.865-2.19-6.221a.98.98 0 0 1 0-1.397 1.007 1.007 0 0 1 1.413 0c2.942 2.907 9.654 2.907 12.597 0a1.007 1.007 0 0 1 1.414 0 .98.98 0 0 1 0 1.397c-1.373 1.356-2.193 3.682-2.193 6.221s.82 4.867 2.193 6.223a.98.98 0 0 1 0 1.397 1 1 0 0 1-.707.29 1 1 0 0 1-.707-.29c-2.943-2.907-9.655-2.907-12.597 0a1.007 1.007 0 0 1-1.414 0m26.969-9.357a2.5 2.5 0 0 0-1.764-.722 2.5 2.5 0 0 0-1.763.722 2.43 2.43 0 0 0-.731 1.741c0 .66.26 1.278.73 1.743a2.52 2.52 0 0 0 3.528 0 2.446 2.446 0 0 0 0-3.484m1.413 4.88a4.5 4.5 0 0 1-3.177 1.3 4.5 4.5 0 0 1-3.177-1.3 4.38 4.38 0 0 1-1.317-3.139c0-1.185.468-2.3 1.317-3.139a4.5 4.5 0 0 1 3.177-1.3c1.2 0 2.329.462 3.177 1.301a4.406 4.406 0 0 1 0 6.277M16.254 30.28a2.5 2.5 0 0 0-1.762-.721c-.667 0-1.293.256-1.765.72a2.447 2.447 0 0 0 0 3.486c.942.929 2.586.93 3.527 0a2.447 2.447 0 0 0 0-3.485m1.414 4.881a4.5 4.5 0 0 1-3.176 1.3 4.5 4.5 0 0 1-3.178-1.3 4.407 4.407 0 0 1 0-6.278 4.5 4.5 0 0 1 3.178-1.3c1.2 0 2.328.462 3.176 1.3a4.407 4.407 0 0 1 0 6.278m25.763 8.175c-6.329 6.253-16.627 6.253-22.956 0-1.634-1.614-2.651-3.275-3.513-5.732l-1.89.647c.968 2.762 2.125 4.64 3.99 6.481C22.616 48.245 27.284 50 31.952 50c4.67 0 9.338-1.755 12.892-5.268 1.989-1.964 3.22-3.904 4.111-6.485l-1.891-.64c-.788 2.279-1.874 3.991-3.633 5.729M16.96 26.399l-1.887-.649c.96-2.728 2.153-4.667 3.993-6.484 7.105-7.021 18.667-7.021 25.772 0 1.943 1.919 3.211 3.919 4.114 6.484l-1.887.649c-.81-2.3-1.899-4.016-3.64-5.737-6.327-6.25-16.62-6.25-22.946 0-1.633 1.614-2.653 3.277-3.519 5.737"/></g></svg><text x="608" y="235" data-d="title">Dead-letter queue</text><text x="608" y="251" data-d="detail">look here</text></svg></div><figcaption>Where did the event stop?</figcaption></figure>
<ul>
<li><code>MatchedEvents</code> or <code>Invocations</code> at zero on EventBridge → the pattern doesn&#39;t match. Test it in the console: it&#39;s case-sensitive.</li>
<li><code>FailedInvocations</code> above zero → the target&#39;s resource policy doesn&#39;t allow EventBridge.</li>
<li>Messages come back again and again → visibility timeout too short, or the worker doesn&#39;t delete them.</li>
<li>An encrypted queue gets nothing from SNS or S3 → the KMS key&#39;s policy must allow that service.</li>
</ul>
<h2 id="failed-deployments">Failed Deployments</h2>
<ul>
<li><strong>CloudFormation</strong>: read the events from the oldest, and find the first <code>FAILED</code>. Turn on &quot;preserve successfully provisioned resources&quot; to look around before the rollback.</li>
<li><strong>CodeDeploy on EC2</strong>: the agent isn&#39;t running, or a hook&#39;s script failed. Its logs are in <code>/opt/codedeploy-agent/deployment-root/</code>.</li>
<li><strong>CodeBuild</strong>: open the phase that failed. &quot;Works on my machine&quot; often means another runtime version.</li>
<li><strong>ECS</strong>: read the task&#39;s <strong>stopped reason</strong>. <code>CannotPullContainerError</code> is about the image or the network; <code>OutOfMemoryError</code> or exit code <code>137</code> is about memory; &quot;failed ELB health checks&quot; often means that the app starts too slowly: use a health check <strong>grace period</strong>.</li>
<li><strong>API Gateway</strong>: the change was never deployed to the stage.</li>
</ul>
<p>After a deployment, run a <strong>smoke test</strong>: a few calls that prove the main path works.</p>
<h2 id="health-checks">Health Checks</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Check</th>
<th>Question</th>
<th>If it fails</th>
</tr>
</thead>
<tbody><tr>
<td><strong>Liveness</strong></td>
<td>Is the process alive?</td>
<td>Restart it</td>
</tr>
<tr>
<td><strong>Readiness</strong></td>
<td>Can it serve requests now?</td>
<td>Send it no traffic for a while</td>
</tr>
<tr>
<td><strong>Deep</strong></td>
<td>Do the database and other services work?</td>
<td>Alert people</td>
</tr>
</tbody></table>
</div>
<p>Keep the first one very light. If a load balancer&#39;s check tests the database, one database problem makes it remove <strong>every</strong> server, and a small problem becomes a total outage.</p>
<h2 id="tools-that-help">Tools That Help</h2>
<ul>
<li><strong>CloudWatch Logs Insights</strong>: search across log groups.</li>
<li><strong>X-Ray</strong>: which call is slow or fails.</li>
<li><strong>CloudTrail</strong>: who changed what, and when.</li>
<li><strong>AWS Health Dashboard</strong>: is it AWS?</li>
<li><strong>AI assistants</strong> can read an error and logs, and suggest causes. Check each idea against the data before you change production.</li>
</ul>
<h2 id="on-the-exam">On the Exam</h2>
<ul>
<li>&quot;After adding the function to a VPC, calls to an outside API time out&quot; → no NAT gateway.</li>
<li>&quot;<code>AccessDenied</code> on an encrypted object, though S3 is allowed&quot; → <code>kms:Decrypt</code> is missing.</li>
<li>&quot;<code>504</code> after 29 seconds&quot; → make the work asynchronous.</li>
<li>&quot;New tasks are killed before they&#39;re ready&quot; → a grace period.</li>
<li>&quot;Users suffer since the last release&quot; → roll back first, then investigate.</li>
</ul>
`,headings:[{id:`read-the-error-first`,text:`Read the Error First`},{id:`permission-or-network`,text:`Permission or Network?`},{id:`lambda`,text:`Lambda`},{id:`events-that-disappear`,text:`Events That Disappear`},{id:`failed-deployments`,text:`Failed Deployments`},{id:`health-checks`,text:`Health Checks`},{id:`tools-that-help`,text:`Tools That Help`},{id:`on-the-exam`,text:`On the Exam`}],parents:[],related:[{title:`Tuning AWS Lambda: Memory, Concurrency and Cold Starts`,description:`Make AWS Lambda functions faster and cheaper: choose the memory from measurements, calculate concurrency, use reserved and provisioned concurrency, cut cold starts with SnapStart, and reuse connections.`,date:`2026-12-25`,urlPath:`/blog/aws/tuning-aws-lambda/`},{title:`Amazon Bedrock AgentCore Explained: Running AI Agents in Production`,description:`What Amazon Bedrock AgentCore does for a developer: Runtime, Memory, Gateway, Identity, Policy and Observability, how to deploy an agent, and when a simple Bedrock call or Step Functions is enough.`,date:`2026-12-27`,urlPath:`/blog/aws/amazon-bedrock-agentcore-explained/`},{title:`Amazon Bedrock for Developers: Converse, Streaming, Tools and Knowledge Bases`,description:`Call AI models from your code with Amazon Bedrock: the Converse API, streaming, tool use, knowledge bases, throttling errors, inference profiles, caching and cost, with diagrams and exam tips.`,date:`2026-12-27`,urlPath:`/blog/aws/amazon-bedrock-for-developers/`},{title:`Athena, OpenSearch, Aurora and Amazon Quick: Search and Analytics for Developers`,description:`Pick the right AWS service to search, query and show your data: Athena for SQL on S3, OpenSearch for full-text search, Aurora for relational data, and Amazon Quick for dashboards, with diagrams.`,date:`2026-12-27`,urlPath:`/blog/aws/aws-search-and-analytics-for-developers/`}],relatedPages:[{title:`AWS Troubleshooting and Optimization Quiz (DVA-C03)`,description:`Exam-style questions on CloudWatch logs, metrics and alarms, X-Ray traces, error codes, health checks, and Lambda memory, concurrency and cold starts.`,urlPath:`/quiz/aws-troubleshooting-and-optimization/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, networking, Bedrock and Kiro, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`HTTP Status Codes`,description:`Look up any HTTP status code, from 100 to 505: what it means, when to use it, and the ones people mix up, like 401 vs 403 or 400 vs 422. Search by number or word.`,urlPath:`/tools/http-status-codes/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/troubleshooting-aws-applications/`,stepNumber:49,stepCount:56,stageNumber:10,stageTitle:`Troubleshooting and Optimization`,previous:{href:`/learning-paths/aws-developer-associate/aws-x-ray-tracing/`,title:`Tracing With AWS X-Ray: Find the Slow Call`},next:{href:`/learning-paths/aws-developer-associate/tuning-aws-lambda/`,title:`Tuning AWS Lambda: Memory, Concurrency and Cold Starts`}}]})})}));