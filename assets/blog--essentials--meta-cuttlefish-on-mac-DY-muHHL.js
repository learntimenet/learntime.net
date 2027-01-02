import{j as e,t}from"./LoaderHider-CAFZ8yDv.js";import{n}from"./cn-DPO9waqL.js";import{t as r}from"./jsx-runtime-CFwixLRt.js";import{t as i}from"./BlogArticlePage-DQFRGD5y.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`How Meta Runs Android's Cuttlefish Emulator Natively on Apple Silicon Macs`,description:`Cuttlefish, Android's high-fidelity virtual device, only ran on Linux, while most app developers use Macs. What Cuttlefish is, how virtual devices run on QEMU with KVM or Apple's Hypervisor framework, and what Meta changed to bring it to macOS.`,date:`2026-11-27`,urlPath:`/blog/essentials/meta-cuttlefish-on-mac/`,html:`<p>Android developers test on virtual devices all day. Most use the Android Emulator, but Android&#39;s own platform teams also use <strong>Cuttlefish</strong>, a virtual device that behaves much more like a real phone. The catch: Cuttlefish only ran on Linux, while many app developers, including Meta&#39;s, work on Apple Silicon Macs. In November 2026, Meta&#39;s engineering blog described how its Reality Labs teams ported Cuttlefish to macOS.</p>
<h2 id="two-kinds-of-android-virtual-devices">Two Kinds of Android Virtual Devices</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Virtual device</th>
<th>Made for</th>
<th>Strength</th>
</tr>
</thead>
<tbody><tr>
<td>Android Emulator (Goldfish)</td>
<td>App developers</td>
<td>Fast, easy, runs on Mac, Windows, Linux</td>
</tr>
<tr>
<td>Cuttlefish</td>
<td>Platform and device teams</td>
<td>Close to real hardware, scriptable, runs many devices on servers</td>
</tr>
</tbody></table>
</div>
<p>Using both means two sets of tools, scripts and bugs that appear on one and not the other. Meta wanted the high-fidelity device on the machines its developers actually use.</p>
<h2 id="how-a-virtual-device-runs">How a Virtual Device Runs</h2>
<p>Cuttlefish runs Android inside <strong>QEMU</strong>, a machine emulator, with help from the operating system&#39;s <strong>hypervisor</strong> so the guest&#39;s code runs directly on the CPU instead of being slowly translated:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>Android (guest) ── virtual devices: disk, network, display, input</span></span>
<span class="line"><span>       │</span></span>
<span class="line"><span>     QEMU ── device backends (vhost-user)</span></span>
<span class="line"><span>       │</span></span>
<span class="line"><span>  Hypervisor ── KVM on Linux, Hypervisor.framework (HVF) on macOS</span></span>
<span class="line"><span>       │</span></span>
<span class="line"><span>   Hardware ── ARM CPU on Apple Silicon</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Apple Silicon Macs have ARM CPUs, like most phones, so an ARM Android guest can run at near-native speed through Apple&#39;s Hypervisor.framework, the macOS counterpart to Linux&#39;s KVM.</p>
<p><strong>vhost-user</strong> is a way to run a virtual device&#39;s backend, like the network or disk, in a separate process that shares memory with QEMU, instead of inside QEMU itself. Cuttlefish relies on it.</p>
<h2 id="what-broke-on-macos">What Broke on macOS</h2>
<p>According to Meta&#39;s post, three assumptions didn&#39;t hold on a Mac:</p>
<ol>
<li><strong>vhost-user was Linux-only</strong> in the build, so the device backends couldn&#39;t hand off to QEMU.</li>
<li><strong>Apple&#39;s hypervisor has resource limits</strong> that QEMU didn&#39;t expect.</li>
<li><strong>The display, build and code signing paths</strong> for macOS didn&#39;t exist.</li>
</ol>
<h2 id="what-meta-changed">What Meta Changed</h2>
<ul>
<li>Relaxed the build restrictions so the <strong>vhost-user components build on macOS</strong>.</li>
<li>Ran QEMU with <strong>Hypervisor.framework instead of KVM</strong>.</li>
<li>Added <strong>BGRA pixel format</strong> support so the screen renders with the right colors.</li>
<li>Turned <strong>mouse clicks into touch input</strong>.</li>
<li>Built a <strong>native Cocoa display</strong>, the macOS window toolkit.</li>
<li>Set up macOS builds with the <strong>JIT entitlement</strong>, code signing and notarization, which macOS requires for apps that run code generated at run time.</li>
</ul>
<p>The result: Meta&#39;s developers run the same high-fidelity virtual device on their Macs, and Meta shares it with external developers building for its ecosystem.</p>
<h2 id="why-this-is-a-good-pattern">Why This Is a Good Pattern</h2>
<p>Porting a tool to where developers work, instead of asking them to change machines, pays off when:</p>
<ul>
<li>The <strong>gap between test and real devices</strong> causes bugs that only appear late.</li>
<li>Two tools for the same job mean <strong>double maintenance</strong>.</li>
<li>The platforms are <strong>close enough</strong>, here ARM on ARM, that the port runs fast.</li>
</ul>
<h2 id="what-to-take-away">What to Take Away</h2>
<ol>
<li>Cuttlefish is Android&#39;s high-fidelity virtual device; until now it needed Linux.</li>
<li>Virtual devices run in QEMU, accelerated by KVM on Linux or Hypervisor.framework on macOS.</li>
<li>Apple Silicon and Android phones share the ARM architecture, so the guest runs at near-native speed.</li>
<li>Meta&#39;s port needed vhost-user on macOS, hypervisor limits handled, a native display, touch input, and signing.</li>
<li>One faithful virtual device everywhere beats two tools that behave differently.</li>
</ol>
<h2 id="source">Source</h2>
<p>Based on <a href="https://engineering.fb.com/2026/11/13/android/cuttlefish-on-mac/">Cuttlefish on Mac: Running Android&#39;s Virtual Device Framework Natively on Apple Silicon</a>, Engineering at Meta, November 2026. The explanations here are our own.</p>
`,headings:[{id:`two-kinds-of-android-virtual-devices`,text:`Two Kinds of Android Virtual Devices`},{id:`how-a-virtual-device-runs`,text:`How a Virtual Device Runs`},{id:`what-broke-on-macos`,text:`What Broke on macOS`},{id:`what-meta-changed`,text:`What Meta Changed`},{id:`why-this-is-a-good-pattern`,text:`Why This Is a Good Pattern`},{id:`what-to-take-away`,text:`What to Take Away`},{id:`source`,text:`Source`}],parents:[],related:[{title:`How Uber Tests Thousands of AI Agent Skills, and What You Can Copy`,description:`Uber went from one AI agent skill to more than 5,000 in a year, used a million times a month. What an agent skill is, why skills need evals, how Uber measures and ranks them, and how to start evaluating your own prompts and skills.`,date:`2026-11-27`,urlPath:`/blog/essentials/uber-agent-skills-evals/`},{title:`nginx2root: What the New nginx Flaws Teach About Protecting Your Origin`,description:`In November 2026, ten nginx vulnerabilities were disclosed, five of them memory corruption bugs called nginx2root. Why a proxy in front of nginx protects from some of them and not others, what "origin protection" means, and the checklist to secure your own servers.`,date:`2026-11-27`,urlPath:`/blog/essentials/cloudflare-nginx2root/`},{title:`How to Publish Your First Expo App on the Google Play Store`,description:`A step-by-step guide to ship an Expo React Native app on Google Play. Set up app.json, build an Android App Bundle with EAS Build, create the Play Console listing, pass the 12-tester closed test, release to production, and ship updates.`,date:`2026-11-26`,urlPath:`/blog/essentials/publish-expo-app-google-play/`},{title:`Git Merge vs Rebase, Explained`,description:`Merge and rebase both bring the changes of one branch into another, but they leave a different history. See what each one does to your commits, when to use which, and the one rule that keeps rebase safe.`,date:`2026-11-20`,urlPath:`/blog/essentials/git-merge-vs-rebase/`}],relatedPages:[{title:`Docker interview questions`,description:`Practice Docker interview questions on images and containers, layers and caching, CMD and ENTRYPOINT, and volumes, with clear answers.`,urlPath:`/interview/docker/`},{title:`Java Quiz`,description:`Test your Java basics: equality, strings, collections, exceptions, and the keywords that come up every day.`,urlPath:`/quiz/java/`}]}})})}));