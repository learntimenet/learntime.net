import{j as e,t}from"./LoaderHider-Dg2G0-y9.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-BL_LHEF-.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`The Team Processes to Agree On as a Tech Lead of an Agile Team`,description:`The common processes a tech lead or team lead should define with an agile team, from Definition of Done and code review to releases, incidents and tech debt, with templates you can copy.`,date:`2026-12-17`,urlPath:`/blog/essentials/team-processes-to-agree-on-as-a-tech-lead/`,html:`<p>You just became the tech lead or team lead of an agile team. Some things go wrong every sprint: a pull request waits three days for a review, a story is &quot;done&quot; but not deployed, nobody knows who answers when production breaks at 2 a.m. Most of these problems don&#39;t come from bad people or bad code. They come from rules nobody agreed on, so everyone follows their own.</p>
<p>This guide lists the processes most teams need, what each one should answer, and a short example you can copy. The goal is not paperwork. The goal is that a new developer can find out &quot;how we do things here&quot; in ten minutes, and that the team stops arguing about the same questions every week.</p>
<h2 id="define-them-with-the-team-not-for-it">Define Them With the Team, Not for It</h2>
<p>A process you write alone and announce is a process people work around. A process the team agreed on is one they defend. As a lead, your job is to:</p>
<ul>
<li><strong>Notice the friction.</strong> Bring a real problem (&quot;three PRs waited more than two days last sprint&quot;), not an abstract rule.</li>
<li><strong>Propose a first version.</strong> A blank page makes meetings long. A short draft gives people something to change.</li>
<li><strong>Let the team decide.</strong> Discuss it in a retrospective or a 30-minute meeting, change it, then agree.</li>
<li><strong>Write it down where the code lives.</strong> A <code>CONTRIBUTING.md</code> or a <code>docs/team/</code> folder in the repository, changed through pull requests like code. Wiki pages are fine too, as long as everyone knows where they are.</li>
<li><strong>Automate what you can.</strong> A rule checked by CI is followed every time. A rule in a document is followed when people remember it.</li>
<li><strong>Review it.</strong> Every few months, or when it hurts, ask in the retrospective: is this rule still useful?</li>
</ul>
<p>Start small. Don&#39;t introduce ten processes in your first week. Fix the two that hurt most, then add more as the team feels the need.</p>
<h2 id="the-processes-at-a-glance">The Processes at a Glance</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Process</th>
<th>The question it answers</th>
<th>Where it usually lives</th>
</tr>
</thead>
<tbody><tr>
<td>Working agreement</td>
<td>How do we work together day to day?</td>
<td><code>docs/team/working-agreement.md</code></td>
</tr>
<tr>
<td>Definition of Ready and Done</td>
<td>When can we start a story? When is it finished?</td>
<td>Team docs, ticket templates</td>
</tr>
<tr>
<td>Git workflow</td>
<td>How do branches, commits and merges work?</td>
<td><code>CONTRIBUTING.md</code>, branch settings</td>
</tr>
<tr>
<td>Code review</td>
<td>Who reviews, how fast, and what do we look for?</td>
<td><code>CONTRIBUTING.md</code>, PR template</td>
</tr>
<tr>
<td>Quality checks</td>
<td>What must pass before code is merged?</td>
<td>CI pipeline</td>
</tr>
<tr>
<td>Releases and deployments</td>
<td>How does code reach production, and how do we roll back?</td>
<td>Pipeline, runbook</td>
</tr>
<tr>
<td>Incidents and on-call</td>
<td>Who answers when production breaks, and what then?</td>
<td>Runbook, on-call schedule</td>
</tr>
<tr>
<td>Bug triage</td>
<td>Which bugs do we fix now, and which can wait?</td>
<td>Ticket tool, team docs</td>
</tr>
<tr>
<td>Tech debt</td>
<td>When do we pay it back?</td>
<td>Backlog, sprint planning</td>
</tr>
<tr>
<td>Technical decisions</td>
<td>How do we decide, and where is it written?</td>
<td><code>docs/adr/</code></td>
</tr>
<tr>
<td>Agile ceremonies</td>
<td>How do we plan, estimate and improve?</td>
<td>Team calendar, working agreement</td>
</tr>
<tr>
<td>Onboarding and knowledge</td>
<td>How does a new person become productive?</td>
<td><code>README.md</code>, onboarding checklist</td>
</tr>
</tbody></table>
</div>
<p>The sections below go through each one.</p>
<h2 id="working-agreement">Working Agreement</h2>
<p>A working agreement is a short list of how the team works together. It answers the small questions that cause big frustration when people answer them differently:</p>
<ul>
<li><strong>Core hours.</strong> When is everyone available for questions and meetings? For example, 10:00 to 16:00 in the team&#39;s main time zone.</li>
<li><strong>Channels.</strong> What goes in chat, what goes in a ticket, what needs a call? A decision made in a private message is a decision the rest of the team never sees.</li>
<li><strong>Response time.</strong> How fast do we answer a question from a teammate? &quot;Within half a day&quot; is a common choice.</li>
<li><strong>Meetings.</strong> Camera on or off, an agenda for every meeting, and at least one day a week without meetings if possible.</li>
<li><strong>Absence.</strong> How do we say we&#39;re sick or on holiday, and who takes over our open work?</li>
</ul>
<p>Keep it to one page. Here is a short example:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold"># Working agreement</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Core hours: 10:00–16:00 CET. Outside them, nobody expects an answer.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Questions go to the team channel, not private messages, so everyone can learn.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> We answer review requests and questions within half a working day.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Every meeting has an agenda in the invite. No agenda, no meeting.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Wednesday afternoon is meeting-free.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Sick or away? Post in the team channel and move your open tickets to "To do".</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="definition-of-ready-and-definition-of-done">Definition of Ready and Definition of Done</h2>
<p>These two lists stop the most common sprint argument: &quot;I thought this story was finished.&quot;</p>
<p>The <strong>Definition of Done</strong> is the list every story must meet before it counts as done. The Scrum Guide makes it a formal part of Scrum: work that doesn&#39;t meet it isn&#39;t part of the increment. A useful Definition of Done is specific and checkable:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold"># Definition of Done</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] Code is merged to main through a reviewed pull request.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] Unit tests cover the new behavior, and the CI pipeline is green.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] The acceptance criteria of the story are checked in a test environment.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] Logs and metrics are added for anything that can fail in production.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] User-facing changes are documented (API docs, changelog, help page).</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] The change is deployed to production, or behind a feature flag that is off.</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>The last line matters. &quot;Done&quot; that stops at &quot;merged&quot; leaves work sitting between merge and release, where nobody owns it.</p>
<p>The <strong>Definition of Ready</strong> is the list a story should meet before the team takes it into a sprint: it has a clear goal, acceptance criteria, no open blocker, and the team has estimated it. It is not part of the Scrum Guide, and some teams find it turns into a wall between product and developers. Use it as a checklist for refinement, not as a reason to refuse work:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold"># Definition of Ready</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] The story says who needs it and why.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] Acceptance criteria are written and the product owner agrees with them.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] Designs, API contracts or examples are linked when needed.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] Dependencies on other teams are known, and none blocks us.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] The team has estimated it, and it fits in one sprint.</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="git-workflow">Git Workflow</h2>
<p>Agree on one way to use Git, so the history stays readable and nobody loses work:</p>
<ul>
<li><strong>Branching.</strong> Most agile teams that deploy often use <strong>trunk-based development</strong>: short-lived branches (a day or two) merged into <code>main</code>, which is always ready to deploy. Long-lived branches like <code>develop</code> and <code>release/*</code> (Git Flow) fit products with planned versions, like a mobile app or a library, better than a web service deployed every day.</li>
<li><strong>Branch names.</strong> For example <code>feature/PAY-142-refund-button</code>, with the ticket key, so the ticket tool can link it.</li>
<li><strong>Merging.</strong> Squash merge, merge commit or rebase? Pick one. Squash merge gives one commit per pull request on <code>main</code>, which is easy to read and to revert. See <a href="/blog/essentials/git-merge-vs-rebase/">Git Merge vs Rebase, Explained</a> for the trade-offs.</li>
<li><strong>Commit messages.</strong> A common format helps. <a href="https://www.conventionalcommits.org/">Conventional Commits</a> is a popular one: <code>fix(payments): reject refunds above the order total</code>.</li>
<li><strong>Protection.</strong> Protect <code>main</code> in GitHub or GitLab: no direct pushes, a review required, CI must pass. This turns the agreement into a rule nobody can forget.</li>
</ul>
<h2 id="code-review">Code Review</h2>
<p>Code review is where teams lose the most time without noticing. Agree on:</p>
<ul>
<li><strong>How many approvals.</strong> One is enough for most changes. Two for risky areas, like payments or security.</li>
<li><strong>Who reviews.</strong> Anyone on the team, not always the lead. A lead who reviews everything becomes the bottleneck, and the team stops learning the code. A <code>CODEOWNERS</code> file can ask the right people automatically for sensitive folders.</li>
<li><strong>How fast.</strong> For example, a first answer within half a working day. A pull request that waits blocks a person, and it gets harder to merge every hour.</li>
<li><strong>Size.</strong> Small pull requests get better reviews. A common guideline is under about 400 changed lines; split bigger work behind a feature flag.</li>
<li><strong>What reviewers look for.</strong> Correctness, tests, readability, security, and whether the change matches the design. Formatting and style are for tools, not humans.</li>
<li><strong>Tone.</strong> Comment on the code, not the person. Mark small remarks as optional, for example with a <code>nit:</code> prefix, so the author knows what blocks the merge.</li>
</ul>
<p>A pull request template reminds authors what reviewers need. In GitHub, put it in <code>.github/pull_request_template.md</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold">## What and why</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">&#x3C;!-- What does this change do, and which ticket does it close? --></span></span>
<span class="line"></span>
<span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold">## How to test</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">&#x3C;!-- Steps a reviewer can follow, or the tests that cover it. --></span></span>
<span class="line"></span>
<span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold">## Checklist</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] Tests added or updated</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] No secrets, passwords or personal data in the code or logs</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [ ] Docs or changelog updated if users see the change</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><h2 id="quality-checks-in-ci">Quality Checks in CI</h2>
<p>Every rule a machine can check should be checked by a machine. Agree on what must pass before a merge, then make the pipeline enforce it:</p>
<ul>
<li><strong>Formatting and linting</strong>, with the project&#39;s formatter and linter. Nobody discusses tabs in a review anymore.</li>
<li><strong>Tests</strong>: unit tests on every pull request, slower integration and end-to-end tests at least before a release.</li>
<li><strong>Security</strong>: dependency scanning and a secret scanner like <a href="/blog/essentials/gitleaks-explained/">Gitleaks</a>.</li>
<li><strong>Build</strong>: the artifact you deploy is the one CI built and tested.</li>
</ul>
<p>Here is a small GitHub Actions workflow for a Node.js project that runs on every pull request. It assumes the project&#39;s <code>package.json</code> has <code>lint</code> and <code>test</code> scripts:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#116329;--shiki-dark:#7EE787">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">CI</span></span>
<span class="line"></span>
<span class="line"><span style="color:#0550AE;--shiki-dark:#79C0FF">on</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  pull_request</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  push</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    branches</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: [</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">main</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">]</span></span>
<span class="line"></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">jobs</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  check</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    runs-on</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">ubuntu-latest</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    steps</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      - </span><span style="color:#116329;--shiki-dark:#7EE787">uses</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">actions/checkout@v4</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      - </span><span style="color:#116329;--shiki-dark:#7EE787">uses</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">actions/setup-node@v4</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">        with</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          node-version</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0550AE;--shiki-dark:#79C0FF">22</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">          cache</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">npm</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      - </span><span style="color:#116329;--shiki-dark:#7EE787">run</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">npm ci</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      - </span><span style="color:#116329;--shiki-dark:#7EE787">run</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">npm run lint</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      - </span><span style="color:#116329;--shiki-dark:#7EE787">run</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">npm test</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Then, in the repository settings, make this check required for merging into <code>main</code>.</p>
<p>Also agree on what happens when the pipeline is red on <code>main</code>: fixing it comes before any new work. A pipeline that stays red for days teaches everyone to ignore it.</p>
<h2 id="releases-and-deployments">Releases and Deployments</h2>
<p>Write down how code goes from <code>main</code> to production, so it doesn&#39;t depend on the one person who &quot;knows how to deploy&quot;:</p>
<ul>
<li><strong>Environments.</strong> Which ones exist (for example dev, staging, production), and what each is for.</li>
<li><strong>Who can deploy, and when.</strong> Ideally anyone on the team, through the pipeline, any working day. Many teams avoid Friday afternoon deployments, not because Fridays are cursed, but because fewer people are around to fix a problem.</li>
<li><strong>How to roll back.</strong> Redeploy the previous version, turn off a feature flag, or revert the commit. Practice it once before you need it.</li>
<li><strong>Feature flags.</strong> Merge unfinished work behind a flag that is off, so <code>main</code> stays deployable. Agree to remove a flag once the feature is fully out, or flags pile up.</li>
<li><strong>Database changes.</strong> Make migrations backward compatible (add a column first, use it in the next release, remove the old one later), so a rollback of the code doesn&#39;t break on the new schema.</li>
<li><strong>Release notes.</strong> Who tells support and users what changed?</li>
</ul>
<p>If you want to measure whether this process works, the four DORA metrics are a common starting point: deployment frequency, lead time for changes, change failure rate and time to restore service.</p>
<h2 id="incidents-and-on-call">Incidents and On-Call</h2>
<p>When production breaks, there is no time to decide who does what. Agree on it before:</p>
<ul>
<li><strong>Severity levels</strong>, so everyone reacts the same way to the same problem:</li>
</ul>
<div data-table-scroll><table>
<thead>
<tr>
<th>Severity</th>
<th>Example</th>
<th>Reaction</th>
</tr>
</thead>
<tbody><tr>
<td>SEV 1</td>
<td>Checkout is down for all users</td>
<td>Drop everything, call the on-call person now</td>
</tr>
<tr>
<td>SEV 2</td>
<td>Checkout fails for one payment method</td>
<td>Fix today, update stakeholders every hour</td>
</tr>
<tr>
<td>SEV 3</td>
<td>A report is slow, but a workaround exists</td>
<td>Fix in the next sprint</td>
</tr>
<tr>
<td>SEV 4</td>
<td>A typo on the settings page</td>
<td>Add to the backlog</td>
</tr>
</tbody></table>
</div>
<ul>
<li><strong>Who is on call</strong>, with a rotation, a schedule everyone can see, and fair compensation if it&#39;s outside working hours.</li>
<li><strong>Roles during an incident.</strong> One person leads and decides, one person fixes, one person communicates with users and managers. In a small team, the lead and the communicator can be the same person, but the fixer shouldn&#39;t also answer every &quot;is it fixed yet?&quot; message.</li>
<li><strong>Runbooks.</strong> For each alert, a short page: what it means, how to check, how to fix or roll back.</li>
<li><strong>Postmortems.</strong> After every SEV 1 and SEV 2, a short written review: what happened, the timeline, why it happened, and actions with an owner and a date. Keep it <strong>blameless</strong>, as Google&#39;s SRE book recommends: look for the gaps in the system that let a mistake reach production, not for a person to blame. People who fear blame hide problems.</li>
</ul>
<h2 id="bug-triage">Bug Triage</h2>
<p>Without a process, bugs are either all urgent or all forgotten. Agree on:</p>
<ul>
<li><strong>Where bugs come in</strong>: one place, like a ticket board or a form for support, not private messages to developers.</li>
<li><strong>Who triages, and how often</strong>: for example, the lead and the product owner, twice a week, or a rotating &quot;bug captain&quot; on the team.</li>
<li><strong>Priority rules</strong>: how much it hurts users times how many users it hurts. A crash on the payment page for everyone beats a wrong color for a few.</li>
<li><strong>What a good bug report contains</strong>: steps to reproduce, what you expected, what happened, environment, screenshots or logs.</li>
<li><strong>A budget</strong>: for example, the team always keeps room for a few bug fixes in each sprint, so urgent bugs don&#39;t break every sprint plan.</li>
</ul>
<h2 id="tech-debt">Tech Debt</h2>
<p>Every team creates tech debt: shortcuts taken to ship, code written before the domain was understood, old libraries. The problem is not having debt. The problem is never paying it back. Agree on:</p>
<ul>
<li><strong>How to record it</strong>: as tickets in the backlog, with the cost of leaving it (&quot;every new payment method takes two extra days because of X&quot;). Product owners prioritize what they understand, and &quot;the code is ugly&quot; is not something they can weigh.</li>
<li><strong>How to pay it back</strong>: a fixed share of every sprint (15 to 20% is a common choice), or regular cleanup sprints, or the &quot;boy scout rule&quot; of leaving the code a bit better with each change. A fixed share works best for most teams, because it doesn&#39;t depend on someone fighting for it each time.</li>
<li><strong>Dependency updates</strong>: a tool like Dependabot or Renovate, and a rule for who merges its pull requests and how often. Updating every week is easy; updating once every two years is a project.</li>
</ul>
<h2 id="technical-decisions">Technical Decisions</h2>
<p>Teams lose time making the same decision twice, because nobody remembers why it was made. An <strong>architecture decision record</strong> (ADR), an idea popularized by Michael Nygard, is a short file that records one decision, its context and its consequences. Keep them numbered in <code>docs/adr/</code> in the repository:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold"># 7. Use PostgreSQL for the orders service</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">Date: 2026-12-17</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">Status: Accepted</span></span>
<span class="line"></span>
<span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold">## Context</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">The orders service needs transactions across orders, payments and stock.</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">The team knows PostgreSQL well, and the company already runs it.</span></span>
<span class="line"></span>
<span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold">## Decision</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">We use PostgreSQL 16 for the orders service, through Spring Data JPA.</span></span>
<span class="line"></span>
<span class="line"><span style="color:#0550AE;--shiki-light-font-weight:bold;--shiki-dark:#79C0FF;--shiki-dark-font-weight:bold">## Consequences</span></span>
<span class="line"></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> We get transactions and foreign keys for free.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> We need to plan read replicas if reads grow beyond one server.</span></span>
<span class="line"><span style="color:#953800;--shiki-dark:#FFA657">-</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> MongoDB, which we considered, is no longer an option for this service.</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Also agree on <strong>who decides what</strong>. For example: the developer decides inside a story, the team decides in a design discussion for anything that touches several services, and the lead decides when the team can&#39;t agree after a time limit. A decision with a clear owner beats a perfect decision that never comes.</p>
<h2 id="agile-ceremonies">Agile Ceremonies</h2>
<p>Scrum and Kanban give you events, but each team still has to agree on how to run them:</p>
<ul>
<li><strong>Sprint length</strong>: two weeks is the most common choice. Shorter means more planning overhead; longer means slower feedback.</li>
<li><strong>Planning</strong>: who prepares the backlog, how much the team commits to, and how to keep room for bugs and tech debt.</li>
<li><strong>Estimation</strong>: story points, t-shirt sizes or no estimates at all. Whatever you choose, use it for planning, never to compare developers or teams.</li>
<li><strong>Daily stand-up</strong>: 15 minutes, focused on the work and its blockers (&quot;what stops this ticket from moving?&quot;), not a status report to the lead. Longer discussions go to a follow-up with only the people who need it.</li>
<li><strong>Review</strong>: show working software to stakeholders and get feedback, not slides.</li>
<li><strong>Retrospective</strong>: the meeting where all the other processes get better. Every retrospective should end with one or two actions, each with an owner, and the next one starts by checking them.</li>
</ul>
<h2 id="onboarding-and-knowledge-sharing">Onboarding and Knowledge Sharing</h2>
<p>A team where only one person understands the billing code has a <strong>bus factor</strong> of one: if that person leaves or gets sick, the team is stuck. Agree on:</p>
<ul>
<li><strong>An onboarding checklist</strong>: accounts and access, how to run the project locally (ideally one command, written in the <code>README.md</code>), a first small ticket, and a buddy to ask questions.</li>
<li><strong>Pairing and rotation</strong>: pair programming on hard tasks, and rotating who works on which part of the code.</li>
<li><strong>Documentation rules</strong>: what must be documented (setup, architecture overview, runbooks, ADRs) and where. Docs next to the code are more likely to stay up to date than docs in a separate tool.</li>
<li><strong>Sharing</strong>: a short demo or tech talk every few weeks, where someone explains something they learned or built.</li>
</ul>
<h2 id="mistakes-to-avoid">Mistakes to Avoid</h2>
<ul>
<li><strong>Copying another team&#39;s process as it is.</strong> What works for a team of 40 on a regulated bank system is too heavy for five people on an internal tool.</li>
<li><strong>Too many rules at once.</strong> Change two things, see if they help, then change more.</li>
<li><strong>Rules nobody checks.</strong> If a rule matters, automate it or check it in the retrospective. If it doesn&#39;t matter, delete it.</li>
<li><strong>The lead as the only gate.</strong> If every review, deploy and decision goes through you, the team can&#39;t work when you are away, and you have no time to lead.</li>
<li><strong>Never revisiting.</strong> A process that made sense a year ago can be pure overhead today. Teams change, and so should their rules.</li>
</ul>
<h2 id="where-to-start">Where to Start</h2>
<p>If you&#39;re new in the role, this order works for most teams:</p>
<ol>
<li><strong>First two weeks</strong>: listen. Ask each person what slows them down, and read the last few retrospectives and incidents.</li>
<li><strong>Then</strong>: agree on the Definition of Done, the code review rules and branch protection. They fix the most common daily friction.</li>
<li><strong>Next</strong>: the release process and the incident process, before the next big outage forces you to.</li>
<li><strong>Later</strong>: tech debt budget, ADRs, onboarding checklist, as the team feels the need.</li>
<li><strong>Always</strong>: review the processes in retrospectives, and remove the ones nobody needs anymore.</li>
</ol>
<p>Good processes are invisible most of the time. The team only notices them when they&#39;re missing: when a release breaks and nobody knows how to roll back, or when the same question comes up for the fifth time. Write down the answers once, and the team can spend its energy on the product instead.</p>
`,headings:[{id:`define-them-with-the-team-not-for-it`,text:`Define Them With the Team, Not for It`},{id:`the-processes-at-a-glance`,text:`The Processes at a Glance`},{id:`working-agreement`,text:`Working Agreement`},{id:`definition-of-ready-and-definition-of-done`,text:`Definition of Ready and Definition of Done`},{id:`git-workflow`,text:`Git Workflow`},{id:`code-review`,text:`Code Review`},{id:`quality-checks-in-ci`,text:`Quality Checks in CI`},{id:`releases-and-deployments`,text:`Releases and Deployments`},{id:`incidents-and-on-call`,text:`Incidents and On-Call`},{id:`bug-triage`,text:`Bug Triage`},{id:`tech-debt`,text:`Tech Debt`},{id:`technical-decisions`,text:`Technical Decisions`},{id:`agile-ceremonies`,text:`Agile Ceremonies`},{id:`onboarding-and-knowledge-sharing`,text:`Onboarding and Knowledge Sharing`},{id:`mistakes-to-avoid`,text:`Mistakes to Avoid`},{id:`where-to-start`,text:`Where to Start`}],parents:[],related:[{title:`How SSH Works, Explained Step by Step`,description:`What SSH is and how it works, step by step - the TCP connection, the key exchange, host keys and known_hosts, logging in with SSH keys, ssh-keygen, ssh-agent, the config file and port forwarding.`,date:`2026-12-14`,urlPath:`/blog/essentials/how-ssh-works/`},{title:`A* Search Algorithm, Explained Step by Step`,description:`How A* finds the shortest path on a grid or a map. The f = g + h score, the open and closed lists, a worked example around a wall, why the heuristic must never overestimate, and a tested Python implementation.`,date:`2026-12-12`,urlPath:`/blog/essentials/a-star-search-algorithm/`},{title:`Gitleaks Explained: Find Secrets in Your Git Repository`,description:`How to use Gitleaks to find API keys, tokens and passwords in your code and Git history, block them with a pre-commit hook and in CI, handle false positives, and what to do when a secret has leaked.`,date:`2026-12-08`,urlPath:`/blog/essentials/gitleaks-explained/`},{title:`How Meta Runs Android's Cuttlefish Emulator Natively on Apple Silicon Macs`,description:`Cuttlefish, Android's high-fidelity virtual device, only ran on Linux, while most app developers use Macs. What Cuttlefish is, how virtual devices run on QEMU with KVM or Apple's Hypervisor framework, and what Meta changed to bring it to macOS.`,date:`2026-11-27`,urlPath:`/blog/essentials/meta-cuttlefish-on-mac/`}],relatedPages:[{title:`Git interview questions`,description:`Practice Git interview questions on merge and rebase, reset and revert, fetch and pull, and stash, with clear answers.`,urlPath:`/interview/git/`},{title:`Git Quiz`,description:`How well do you know Git? Test yourself on commits, branches, merging, rebasing, and undoing mistakes.`,urlPath:`/quiz/git/`},{title:`Jira Markup Editor`,description:`Edit a Jira description as formatted text, like in Jira, and copy it as Jira wiki markup or Markdown. Headings, lists, tables, code blocks and panels, with templates. Free, in your browser.`,urlPath:`/tools/jira-markup-editor/`}]}})})}));