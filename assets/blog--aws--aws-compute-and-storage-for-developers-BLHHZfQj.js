import{A as e,t}from"./LoaderHider-DYuRVX6L.js";import{n,r}from"./cn-D8DQR1tP.js";import{t as i}from"./BlogArticlePage-CE16Nxyp.js";var a=r(),o=e(),s=n();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`EC2, Elastic Beanstalk, Amplify, EBS and EFS: Compute and Storage for Developers`,description:`Where to run your code and keep its files on AWS: EC2 and Auto Scaling, Elastic Beanstalk and its deployment policies, Amplify, CloudShell, and EBS, EFS or S3, with diagrams and exam tips.`,date:`2026-12-27`,urlPath:`/blog/aws/aws-compute-and-storage-for-developers/`,html:`<p>Lambda gets most of the attention, but the exam also has apps on servers, a website to publish and files to share. The question is nearly always the same: <strong>who manages the machine, you or AWS?</strong></p>
<h2 id="where-to-run-it">Where to Run It</h2>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 964 145" width="964" style="min-width:694px" role="img" aria-label="From the most control to the least work. EC2: you manage it. Beanstalk: AWS sets up EC2. ECS, Fargate: you give an image. Lambda: you give a function. EC2 → Beanstalk. Beanstalk → ECS, Fargate. ECS, Fargate → Lambda"><defs><marker id="arrow-from-the-most-control-to-the-least-work" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 72.5H276" data-d="edge" marker-end="url(#arrow-from-the-most-control-to-the-least-work)"/><path d="M436 72.5H528" data-d="edge" marker-end="url(#arrow-from-the-most-control-to-the-least-work)"/><path d="M688 72.5H780" data-d="edge" marker-end="url(#arrow-from-the-most-control-to-the-least-work)"/><rect x="24" y="24" width="160" height="97" rx="12" data-d="box" data-tone="plain"/><svg data-d="icon" x="87" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="M22 41h19V23H22zm21-18h3v2h-3v2h3v2h-3v2h3v2h-3v3h3v2h-3v2h3v2h-3.137c-.255.587-.84 1-1.519 1H41v3h-2v-3h-2v3h-2v-3h-2v3h-2v-3h-2v3h-2v-3h-3v3h-2v-3h-.344a1.66 1.66 0 0 1-1.519-1H18v-2h2v-2h-2v-2h2v-3h-2v-2h2v-2h-2v-2h2v-2h-2v-2h2v-.344c0-.913.743-1.656 1.656-1.656H22v-3h2v3h3v-3h2v3h2v-3h2v3h2v-3h2v3h2v-3h2v3h.344c.913 0 1.656.743 1.656 1.656zM32 52H12V32h4v-2h-4.157A1.845 1.845 0 0 0 10 31.843v20.314c0 1.016.826 1.843 1.843 1.843h20.314A1.845 1.845 0 0 0 34 52.157V48h-2zm22-40.157v20.314A1.845 1.845 0 0 1 52.157 34H48v-2h4V12H32v4h-2v-4.157c0-1.016.826-1.843 1.843-1.843h20.314c1.017 0 1.843.827 1.843 1.843"/></g></svg><text x="104" y="90" data-d="title">EC2</text><text x="104" y="106" data-d="detail">you manage it</text><rect x="276" y="24" width="160" height="97" rx="12" data-d="box" data-tone="plain"/><svg data-d="icon" x="339" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="M38.992 38.005a2 2 0 0 0-1.998-1.999 2 2 0 0 0 0 3.998 2 2 0 0 0 1.998-1.999m-7.99-8.996a2 2 0 0 0 0-3.998 2 2 0 0 0 0 3.998m-6.992 8.996a2 2 0 0 0 0-3.998 2 2 0 0 0 0 3.998m16.98 0c0 1.858-1.278 3.41-2.997 3.857v4.14c0 .552-.447 1-.999 1H32V51h-1.998v-7.997H24.01a1 1 0 0 1-1-1v-2.14c-1.718-.447-2.996-2-2.996-3.857a4 4 0 0 1 3.996-3.998 4 4 0 0 1 3.995 3.998c0 1.857-1.278 3.41-2.997 3.857v1.141h4.994V30.866c-1.719-.447-2.996-1.999-2.996-3.856A4 4 0 0 1 31 23.01a4 4 0 0 1 3.995 3.999c0 1.857-1.277 3.41-2.996 3.856v14.136h3.995v-3.14c-1.719-.447-2.996-2-2.996-3.857a4 4 0 0 1 3.995-3.998 4 4 0 0 1 3.995 3.998M53 32.998c0 5.903-4.39 8.006-8.499 8.006v-2c1.955 0 6.501-.584 6.501-6.006 0-3.255-1.916-5.29-5.698-6.051a.996.996 0 0 1-.799-.92c-.187-3.142-1.992-4.256-3.48-4.256-1.002 0-1.942.48-2.58 1.316a.997.997 0 0 1-1.73-.262c-.604-1.636-1.467-3.005-2.568-4.07-1.357-1.318-5.08-4.146-10.335-1.988-3.024 1.231-5.39 4.792-5.39 8.108 0 .365.023.733.068 1.094a1 1 0 0 1-.751 1.094c-1.77.439-4.741 1.786-4.741 5.877q.002.223.013.423c.178 3.173 2.973 5.642 6.363 5.642h.64v2h-.64c-4.45 0-8.12-3.299-8.356-7.508A10 10 0 0 1 11 32.94c0-4.938 3.336-6.857 5.436-7.576a12 12 0 0 1-.011-.49c0-4.137 2.851-8.418 6.632-9.958 4.4-1.806 9.069-.909 12.48 2.402.99.957 1.814 2.11 2.463 3.437a5.14 5.14 0 0 1 3.025-.983c2.387 0 4.894 1.671 5.4 5.38C50.673 26.239 53 29.002 53 32.999"/></g></svg><text x="356" y="90" data-d="title">Beanstalk</text><text x="356" y="106" data-d="detail">AWS sets up EC2</text><rect x="528" y="24" width="160" height="97" rx="12" data-d="box" data-tone="brand"/><svg data-d="icon" x="570" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="m50 36.382-6-3V25a1 1 0 0 0-.515-.874L35 19.412V12.75l15 8.822zm1.507-16.244-17-10a1.001 1.001 0 0 0-1.507.863v9c0 .362.197.697.515.873L42 25.588V34c0 .38.214.725.553.895l8 4a1 1 0 0 0 .972-.044c.295-.183.475-.504.475-.85V21c0-.355-.188-.683-.493-.863M32 51.828 15 41.439V21.554l14-8.75v6.642l-7.53 4.706A1 1 0 0 0 21 25v13a1 1 0 0 0 .485.857l10 6a1 1 0 0 0 .994.021l10.509-5.732 5.047 2.883zm18.496-10.696-7-4a1 1 0 0 0-.975-.01l-10.498 5.726L23 37.434v-11.88l7.53-4.706A1 1 0 0 0 31 20v-9a1 1 0 0 0-1.53-.847l-16 10A1 1 0 0 0 13 21v21c0 .348.182.671.479.854l18 11a1 1 0 0 0 1.042 0l18-11a1 1 0 0 0-.025-1.722"/></g></svg><svg data-d="icon" x="612" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="M42.467 46.382v-3.764l1.994-1v3.764zm-3.987-4.764 1.994 1v3.764l-1.994-1zm-4.983 9.764v-3.764l1.993-1v3.764zm-3.987-4.764 1.993 1v3.764l-1.993-1zm-4.984-.236v-3.764l1.994-1v3.764zm-3.987-4.764 1.994 1v3.764l-1.994-1zm2.99-2.5 1.759.882-1.758.882L21.77 40zm8.971 5 1.758.882-1.758.882L30.742 45zm8.97-5L43.23 40l-1.759.882L39.712 40zm4.433-.012-3.987-2a.99.99 0 0 0-.891 0l-3.987 2a1 1 0 0 0-.551.894v3.882l-3.541-1.776a.99.99 0 0 0-.892 0l-3.54 1.776V40a1 1 0 0 0-.552-.894l-3.987-2a.99.99 0 0 0-.89 0l-3.988 2a1 1 0 0 0-.55.894v6c0 .379.212.725.55.895l3.987 2a1 1 0 0 0 .891 0l3.541-1.777V51c0 .379.214.725.552.895l3.986 2a1 1 0 0 0 .892 0l3.986-2c.338-.17.552-.516.552-.895v-3.882l3.54 1.777a1 1 0 0 0 .892 0l3.987-2c.338-.17.55-.516.55-.895v-6a1 1 0 0 0-.55-.894M54 28.09c0 5.103-11.077 7.856-21.5 7.856S11 33.193 11 28.09c0-2.461 2.68-4.616 7.547-6.067l.568 1.917c-3.776 1.126-6.122 2.716-6.122 4.15 0 2.764 8.343 5.856 19.507 5.856s19.507-3.092 19.507-5.856c0-1.434-2.346-3.024-6.122-4.15l.568-1.917C51.32 23.474 54 25.629 54 28.09M32.5 12.064 40.547 15 32.5 17.936 24.453 15zm8.868 16.584c-1.556.7-4.155 1.516-7.871 1.645V19.701l8.97-3.273v10.485c0 .754-.431 1.435-1.1 1.735m-18.835-1.735V16.428l8.97 3.273v10.592c-3.716-.129-6.315-.945-7.87-1.645-.669-.3-1.1-.981-1.1-1.735m.283 3.56c1.87.842 5.07 1.846 9.684 1.846 4.615 0 7.813-1.004 9.684-1.846 1.383-.622 2.277-2.019 2.277-3.56V15a1 1 0 0 0-.656-.94l-10.964-4a1 1 0 0 0-.682 0l-10.964 4a1 1 0 0 0-.656.94v11.913c0 1.541.894 2.938 2.277 3.56"/></g></svg><text x="608" y="90" data-d="title">ECS, Fargate</text><text x="608" y="106" data-d="detail">you give an image</text><rect x="780" y="24" width="160" height="97" rx="12" data-d="box" data-tone="teal"/><svg data-d="icon" x="843" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="M22.68 52h-9.106l10.264-21.59 4.562 9.451zm2.047-24.333a.99.99 0 0 0-.896-.564h-.003a.99.99 0 0 0-.896.569L11.097 52.569c-.147.31-.126.674.057.965.181.29.5.466.842.466H23.31a1 1 0 0 0 .9-.572l6.194-13.144a1 1 0 0 0-.005-.864zM51.008 52h-9.022L26.955 19.578a1 1 0 0 0-.903-.578h-5.924l.007-7h11.68l14.96 32.42c.163.354.516.58.904.58h3.33zm.996-9h-3.69l-14.96-32.42a1 1 0 0 0-.903-.58H19.14a1 1 0 0 0-.996.999l-.008 9A.993.993 0 0 0 19.131 21h6.286l15.03 32.422a1 1 0 0 0 .903.578h10.654c.55 0 .996-.448.996-1v-9c0-.552-.445-1-.996-1"/></g></svg><text x="860" y="90" data-d="title">Lambda</text><text x="860" y="106" data-d="detail">you give a function</text></svg></div><figcaption>From the most control to the least work</figcaption></figure>
<div data-table-scroll><table>
<thead>
<tr>
<th>Service</th>
<th>Choose it when</th>
</tr>
</thead>
<tbody><tr>
<td><strong>EC2</strong></td>
<td>You need the operating system, special hardware or software that must be installed</td>
</tr>
<tr>
<td><strong>Elastic Beanstalk</strong></td>
<td>You have a normal web app and want it online without building the setup</td>
</tr>
<tr>
<td><strong>ECS / EKS</strong></td>
<td>You already have containers</td>
</tr>
<tr>
<td><strong>Lambda</strong></td>
<td>Work starts from an event and lasts less than 15 minutes</td>
</tr>
<tr>
<td><strong>Amplify Hosting</strong></td>
<td>You have a React, Vue or Next.js site in Git</td>
</tr>
</tbody></table>
</div>
<h2 id="ec2-what-a-developer-must-know">EC2: What a Developer Must Know</h2>
<ul>
<li><strong>Rights come from a role</strong>, through an <strong>instance profile</strong>. Never copy keys to a server. The SDK finds the role&#39;s temporary keys by itself, from the instance&#39;s metadata service. <strong>IMDSv2</strong> protects this service by asking for a token first.</li>
<li><strong>User data</strong> is a script that runs at the <strong>first</strong> start, for example to install the CodeDeploy agent.</li>
<li>An <strong>AMI</strong> is an image of a ready machine. New machines made from it start faster than with a long script.</li>
</ul>
<p><strong>EC2 Auto Scaling</strong> keeps the right number of instances and replaces the ones that fail:</p>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 712 290" width="712" style="min-width:513px" role="img" aria-label="Target tracking adds and removes instances to hold a value. CloudWatch: average CPU: 80%. Auto Scaling: target: 50%. New instances: from the AMI. Load balancer: sends them traffic. CloudWatch → Auto Scaling. Auto Scaling → New instances. Load balancer → New instances"><defs><marker id="arrow-target-tracking-adds-and-removes-instances-to-hold-a-value" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 72.5H276" data-d="edge" marker-end="url(#arrow-target-tracking-adds-and-removes-instances-to-hold-a-value)"/><path d="M436 72.5H528" data-d="edge" marker-end="url(#arrow-target-tracking-adds-and-removes-instances-to-hold-a-value)"/><path d="M608 169V121" data-d="edge" marker-end="url(#arrow-target-tracking-adds-and-removes-instances-to-hold-a-value)"/><rect x="24" y="24" width="160" height="97" rx="12" data-d="box" data-tone="coral"/><svg data-d="icon" x="87" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#e7157b" d="M0 0h64v64H0z"/><path fill="#fff" d="M42.184 39.381a4.095 4.095 0 0 0-8.189 0 4.095 4.095 0 0 0 8.189 0m2 0c0 3.353-2.734 6.081-6.095 6.081s-6.094-2.728-6.094-6.08c0-3.354 2.734-6.082 6.094-6.082s6.095 2.728 6.095 6.081m6.559 10.235-4.897-4.4a10 10 0 0 1-1.061 1.19l4.886 4.397a.806.806 0 0 0 1.131-.059.8.8 0 0 0-.059-1.128m-12.654-2.524c4.262 0 7.729-3.46 7.729-7.71 0-4.252-3.467-7.711-7.729-7.711-4.26 0-7.727 3.459-7.727 7.71s3.467 7.71 7.727 7.71m13.992 1.042a2.796 2.796 0 0 1 .207 3.946c-.553.61-1.317.92-2.083.92a2.8 2.8 0 0 1-1.872-.713l-5.161-4.646a9.67 9.67 0 0 1-5.083 1.446c-5.364 0-9.727-4.354-9.727-9.706s4.363-9.706 9.727-9.706c5.365 0 9.729 4.354 9.729 9.706a9.6 9.6 0 0 1-.921 4.095zM17.697 23.538c0 .401.023.8.07 1.185a.997.997 0 0 1-.806 1.101C15.084 26.308 12 27.772 12 32.157c0 3.323 1.836 5.157 3.377 6.11.672.423 1.263.638 1.761.643h8.989v1.996h-9c-.884-.01-1.827-.329-2.81-.947C12.708 38.964 10 36.62 10 32.157c0-5.27 3.526-7.293 5.71-8.04a14 14 0 0 1-.013-.579c0-4.378 2.976-8.916 6.924-10.56 4.611-1.927 9.498-.971 13.066 2.556 1.047 1.033 1.917 2.274 2.598 3.702a5.3 5.3 0 0 1 3.174-1.061c2.415 0 5.128 1.793 5.663 5.715C50.58 24.722 54 27.278 54 32.217c0 2.89-1.136 5.24-3.287 6.792l-1.172-1.616C51.173 36.214 52 34.473 52 32.217c0-4.978-4.189-6.217-5.99-6.519a.996.996 0 0 1-.824-1.127c-.255-3.04-2.045-4.401-3.727-4.401-1.057 0-2.05.516-2.725 1.416a.999.999 0 0 1-1.741-.26c-.634-1.752-1.547-3.223-2.712-4.375-1.43-1.411-5.348-4.444-10.89-2.132-3.193 1.33-5.694 5.16-5.694 8.72"/></g></svg><text x="104" y="90" data-d="title">CloudWatch</text><text x="104" y="106" data-d="detail">average CPU: 80%</text><rect x="276" y="24" width="160" height="97" rx="12" data-d="box" data-tone="brand"/><svg data-d="icon" x="339" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="M54 31.43h-7.4l3.31-3.31L48.49 26.7l-5.736 5.737 5.736 5.738 1.421-1.422-3.31-3.31H54zm-39.91-3.31 3.31 3.31H10v2.012h7.4l-3.31 3.31 1.421 1.422 5.736-5.738-5.736-5.737zm11.767 11.354h12.061V27.409H25.857zm14.071-13.07h2.01v2.01h-2.01v2.011h2.01v2.011h-2.01v2.01h2.01v2.012h-2.01v2.01h2.01v2.011h-2.01v-.695c0 .938-.763 1.7-1.698 1.7h.693v2.011h-2.01v-2.01h-2.01v2.01h-2.01v-2.01h-2.01v2.01h-2.01v-2.01h-2.011v2.01h-2.01v-2.01h.693a1.7 1.7 0 0 1-1.699-1.7v.694h-2.01v-2.01h2.01v-2.011h-2.01v-2.011h2.01v-2.01h-2.01v-2.012h2.01v-2.01h-2.01v-2.011h2.01v.695c0-.938.763-1.7 1.7-1.7h-.694v-2.011h2.01v2.01h2.01v-2.01h2.01v2.01h2.01v-2.01h2.01v2.01h2.011v-2.01h2.01v2.01h-.693c.935 0 1.698.763 1.698 1.7zm-7.035 23.748V44.5h-2.01v5.652l-3.601-3.602-1.421 1.422L31.887 54l6.027-6.028-1.421-1.422zm-5.688-32.765-1.267-1.562L31.888 11l5.949 4.825-1.267 1.562-3.677-2.983v6.973h-2.01v-6.973z"/></g></svg><text x="356" y="90" data-d="title">Auto Scaling</text><text x="356" y="106" data-d="detail">target: 50%</text><rect x="528" y="24" width="160" height="97" rx="12" data-d="box" data-tone="teal"/><svg data-d="icon" x="591" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#ed7100" d="M0 0h64v64H0z"/><path fill="#fff" d="M22 41h19V23H22zm21-18h3v2h-3v2h3v2h-3v2h3v2h-3v3h3v2h-3v2h3v2h-3.137c-.255.587-.84 1-1.519 1H41v3h-2v-3h-2v3h-2v-3h-2v3h-2v-3h-2v3h-2v-3h-3v3h-2v-3h-.344a1.66 1.66 0 0 1-1.519-1H18v-2h2v-2h-2v-2h2v-3h-2v-2h2v-2h-2v-2h2v-2h-2v-2h2v-.344c0-.913.743-1.656 1.656-1.656H22v-3h2v3h3v-3h2v3h2v-3h2v3h2v-3h2v3h2v-3h2v3h.344c.913 0 1.656.743 1.656 1.656zM32 52H12V32h4v-2h-4.157A1.845 1.845 0 0 0 10 31.843v20.314c0 1.016.826 1.843 1.843 1.843h20.314A1.845 1.845 0 0 0 34 52.157V48h-2zm22-40.157v20.314A1.845 1.845 0 0 1 52.157 34H48v-2h4V12H32v4h-2v-4.157c0-1.016.826-1.843 1.843-1.843h20.314c1.017 0 1.843.827 1.843 1.843"/></g></svg><text x="608" y="90" data-d="title">New instances</text><text x="608" y="106" data-d="detail">from the AMI</text><rect x="528" y="169" width="160" height="97" rx="12" data-d="box" data-tone="plain"/><svg data-d="icon" x="591" y="180" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#8c4fff" d="M0 0h64v64H0z"/><path fill="#fff" d="M23.5 42C17.71 42 13 37.29 13 31.5S17.71 21 23.5 21 34 25.71 34 31.5 29.29 42 23.5 42M48 48c0 1.654-1.346 3-3 3s-3-1.346-3-3 1.346-3 3-3 3 1.346 3 3m-3-35c1.654 0 3 1.346 3 3s-1.346 3-3 3-3-1.346-3-3 1.346-3 3-3m3 16c1.654 0 3 1.346 3 3s-1.346 3-3 3-3-1.346-3-3 1.346-3 3-3m-12.099 4h7.201A5.01 5.01 0 0 0 48 37c2.757 0 5-2.243 5-5s-2.243-5-5-5a5.01 5.01 0 0 0-4.898 4h-7.127a12.5 12.5 0 0 0-.879-4.144l7.703-6.389A4.94 4.94 0 0 0 45 21c2.757 0 5-2.243 5-5s-2.243-5-5-5-5 2.243-5 5c0 1.224.459 2.331 1.191 3.201l-7.019 5.823C31.977 21.42 28.021 19 23.5 19 16.607 19 11 24.607 11 31.5S16.607 44 23.5 44c4.243 0 7.993-2.129 10.254-5.371l7.437 6.17C40.459 45.669 40 46.776 40 48c0 2.757 2.243 5 5 5s5-2.243 5-5-2.243-5-5-5a4.94 4.94 0 0 0-2.201.533l-8.029-6.66c.574-1.2.966-2.5 1.131-3.873"/></g></svg><text x="608" y="235" data-d="title">Load balancer</text><text x="608" y="251" data-d="detail">sends them traffic</text></svg></div><figcaption>Target tracking adds and removes instances to hold a value</figcaption></figure>
<p>With <strong>target tracking</strong>, you say &quot;keep the CPU at 50%&quot; and AWS does the rest. For workers that read a queue, CPU says little: follow the <strong>number of messages per instance</strong>. If you know that Monday at 9 is busy, use <strong>scheduled</strong> scaling.</p>
<p>Instances come and go, so keep nothing important on them: sessions in ElastiCache, files in S3, logs in CloudWatch.</p>
<h2 id="elastic-beanstalk">Elastic Beanstalk</h2>
<p>You upload your code. Beanstalk creates the instances, the load balancer, the scaling and the monitoring. You pay only for these resources, and you can still open and change them.</p>
<ul>
<li>An <strong>application</strong> has <strong>versions</strong> (a zip in S3) and <strong>environments</strong> (such as test and production).</li>
<li>A <strong>web</strong> environment answers HTTP. A <strong>worker</strong> environment reads an SQS queue; <code>cron.yaml</code> gives it tasks at fixed times.</li>
<li>Files in <strong><code>.ebextensions/</code></strong> (<code>.config</code>, in YAML) change settings and add resources.</li>
<li>Create the production database <strong>outside</strong> the environment. Otherwise, it can be deleted with it.</li>
</ul>
<p>Learn this table well:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Deployment policy</th>
<th>Capacity during it</th>
<th>Extra cost</th>
<th>If it fails</th>
</tr>
</thead>
<tbody><tr>
<td><strong>All at once</strong></td>
<td>None for a short time</td>
<td>No</td>
<td>Deploy the old version again</td>
</tr>
<tr>
<td><strong>Rolling</strong></td>
<td>Reduced by one batch</td>
<td>No</td>
<td>Deploy the old version again</td>
</tr>
<tr>
<td><strong>Rolling with additional batch</strong></td>
<td>Full</td>
<td>A little</td>
<td>Deploy the old version again</td>
</tr>
<tr>
<td><strong>Immutable</strong></td>
<td>Full, on new instances</td>
<td>Double, for a moment</td>
<td>Delete the new instances: quick, safe</td>
</tr>
<tr>
<td><strong>Traffic splitting</strong></td>
<td>Full, a share of users first</td>
<td>Double, for a moment</td>
<td>Send the traffic back</td>
</tr>
</tbody></table>
</div>
<p><strong>Blue/green</strong> isn&#39;t in this list because you do it yourself: copy the environment, deploy to the copy, test it, then <strong>swap the URLs</strong>.</p>
<h2 id="amplify">Amplify</h2>
<p><strong>Amplify Hosting</strong> publishes a web front end from a Git repository. Each push builds and deploys, each <strong>branch</strong> can have its own address, and a pull request can get a <strong>preview</strong>. It adds HTTPS and a CDN.</p>
<p>Amplify also has libraries and tools to add sign-in (Cognito), data and files to an app with little code. In a question, &quot;a front-end team wants to publish a single-page app from Git with the least work&quot; means Amplify.</p>
<h2 id="cloudshell">CloudShell</h2>
<p><strong>CloudShell</strong> is a terminal in the AWS console, in your browser. The AWS CLI is installed and uses <strong>your console rights</strong>, so there are no keys to create. Your home folder keeps 1 GB per region. It is good for a quick command, not for running an app.</p>
<h2 id="where-to-keep-files">Where to Keep Files</h2>
<figure data-diagram><div data-diagram-scroll><svg viewBox="0 0 460 435" width="460" style="min-width:331px" role="img" aria-label="One machine, many machines, or an API. EBS: a disk. Many instances: tasks, functions. EFS: a shared folder. S3: objects, by HTTPS. One instance ↔ EBS. Many instances ↔ EFS. Any app, any user ↔ S3"><defs><marker id="arrow-one-machine-many-machines-or-an-api" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" data-d="arrow"/></marker></defs><path d="M184 72.5H276" data-d="edge" marker-end="url(#arrow-one-machine-many-machines-or-an-api)" marker-start="url(#arrow-one-machine-many-machines-or-an-api)"/><path d="M184 217.5H276" data-d="edge" marker-end="url(#arrow-one-machine-many-machines-or-an-api)" marker-start="url(#arrow-one-machine-many-machines-or-an-api)"/><path d="M184 362.5H276" data-d="edge" marker-end="url(#arrow-one-machine-many-machines-or-an-api)" marker-start="url(#arrow-one-machine-many-machines-or-an-api)"/><rect x="24" y="24" width="160" height="97" rx="12" data-d="box" data-tone="plain"/><text x="104" y="76.5" data-d="title">One instance</text><rect x="276" y="24" width="160" height="97" rx="12" data-d="box" data-tone="brand"/><svg data-d="icon" x="339" y="35" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#7aa116" d="M0 0h64v64H0z"/><path fill="#fff" d="M52 46h2v8h-8v-2h4.796l-5.549-6.341 1.506-1.318L52 50.338zm-32.247-.341L14.204 52H19v2h-8v-8h2v4.338l5.247-5.997zM54 10v8h-2v-4.338l-5.247 5.997-1.506-1.318L50.796 12H46v-2zm-39.796 2 5.549 6.341-1.506 1.318L13 13.662V18h-2v-8h8v2zM32.5 24c-6.007 0-8.5-1.303-8.5-2 0-.773 2.308-2 8.5-2 5.863 0 8.5 1.169 8.5 2 0 .697-2.493 2-8.5 2m.086 19C26.664 43 24 41.831 24 41V24.622C26.406 25.82 30.387 26 32.5 26s6.094-.18 8.5-1.378V41c0 .831-2.61 2-8.414 2M32.5 18c-4.79 0-10.5.694-10.5 4v19c0 3.306 5.757 4 10.586 4C36.476 45 43 44.48 43 41V22c0-3.48-6.578-4-10.5-4"/></g></svg><text x="356" y="90" data-d="title">EBS</text><text x="356" y="106" data-d="detail">a disk</text><rect x="24" y="169" width="160" height="97" rx="12" data-d="box" data-tone="plain"/><text x="104" y="214" data-d="title">Many instances</text><text x="104" y="230" data-d="detail">tasks, functions</text><rect x="276" y="169" width="160" height="97" rx="12" data-d="box" data-tone="brand"/><svg data-d="icon" x="339" y="180" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#7aa116" d="M0 0h64v64H0z"/><path fill="#fff" d="M52.856 10h-6.981v2h4.457l-5.28 5.293 1.411 1.414 5.396-5.41V18h1.994v-7c0-.552-.445-1-.997-1m-41.008 3.297 5.396 5.41 1.41-1.414L13.375 12h4.457v-2h-6.981a1 1 0 0 0-.998 1v7h1.995zm40.01 37.406-5.395-5.41-1.41 1.414L50.332 52h-4.457v2h6.981a1 1 0 0 0 .997-1v-7H51.86zM20.843 26.465c0-2.945 2.053-6.115 4.67-7.216 4.548-1.905 7.77.601 8.942 1.768.959.954 1.709 2.176 2.227 3.632a1 1 0 0 0 .79.652c.363.052.725-.094.946-.388.542-.723 1.331-1.137 2.166-1.137 1.256 0 2.78.977 2.943 3.731.026.451.349.827.79.92 3.26.687 4.912 2.49 4.912 5.359 0 .714-.086 1.362-.256 1.926l1.911.576c.226-.751.34-1.593.34-2.502 0-3.611-2.045-6.126-5.782-7.144-.483-3.337-2.789-4.866-4.858-4.866-.938 0-1.836.288-2.604.818a11 11 0 0 0-2.12-2.997c-3.037-3.019-7.192-3.839-11.116-2.193-3.361 1.413-5.895 5.308-5.895 9.061q0 .186.009.381c-3.004 1.064-4.769 3.588-4.769 6.897q.002.255.017.5c.16 2.921 2.104 5.445 4.95 6.431l.651-1.89c-2.076-.72-3.493-2.545-3.61-4.65a7 7 0 0 1-.013-.391c0-3.642 2.552-4.823 4.075-5.202.488-.122.809-.589.75-1.09a8 8 0 0 1-.066-.986M40.83 34.6c0-.312-.069-.488-.129-.543-.05-.048-.178-.071-.338-.059L30.32 34a1 1 0 0 1-.997-1 7 7 0 0 0-.128-1h-2.286c-.095.349-.188.831-.195 1.009-.021.537-.462.991-.998.991h-2.302c-.232-.013-.356.008-.407.057-.06.055-.13.231-.13.543V45H40.83zm1.995 2.4v4.764L45.2 37zm-.105 9.447-.009-.004a.99.99 0 0 1-.884.557H21.88a1 1 0 0 1-.998-1V34.6c0-1.068.415-1.68.763-2.005.327-.305.905-.656 1.838-.593l1.352-.001c.166-.873.562-2.001 1.5-2.001h3.492q.097 0 .19.019c.799.155 1.108 1.164 1.227 1.981h9.049c.87-.066 1.443.289 1.769.595.347.325.762.937.762 2.005v.4h3.99a1 1 0 0 1 .892 1.447zm-24.065.26L13.375 52h4.457v2h-6.981a1 1 0 0 1-.998-1v-7h1.995v4.703l5.396-5.41z"/></g></svg><text x="356" y="235" data-d="title">EFS</text><text x="356" y="251" data-d="detail">a shared folder</text><rect x="24" y="314" width="160" height="97" rx="12" data-d="box" data-tone="plain"/><text x="104" y="366.5" data-d="title">Any app, any user</text><rect x="276" y="314" width="160" height="97" rx="12" data-d="box" data-tone="teal"/><svg data-d="icon" x="339" y="325" width="34" height="34" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g fill="none" fill-rule="evenodd"><path fill="#7aa116" d="M0 0h64v64H0z"/><path fill="#fff" d="m47.759 33.948.234-1.817c2.173 1.254 2.849 1.99 3.044 2.293-.324.061-1.205.085-3.278-.476M30.499 21c-10.374 0-17.117-2.512-17.5-4.304v-.185c.35-1.119 6.14-4.51 17.5-4.51 11.34 0 17.133 3.38 17.5 4.504v.111C47.725 18.446 40.962 21 30.5 21m15.319 12.362c-4.765-1.565-10.906-4.383-13.224-5.474a2.09 2.09 0 0 0-2.082-1.982A2.097 2.097 0 0 0 28.418 28c0 1.154.94 2.094 2.094 2.094.457 0 .877-.152 1.22-.4 2.4 1.128 8.887 4.104 13.826 5.686l-1.721 13.344C43.583 50.352 38.919 52 30.497 52c-8.425 0-13.092-1.648-13.342-3.249l-3.72-28.937C16.945 21.915 23.749 23 30.5 23c6.75 0 13.554-1.085 17.065-3.185zM50 16.5c0-3.069-8.34-6.5-19.5-6.5S11 13.431 11 16.5v.543l4.174 31.99C15.874 53.516 26.123 54 30.497 54c4.372 0 14.616-.484 15.32-4.993l1.684-13.06c1.277.332 2.31.51 3.115.508.99 0 1.657-.252 2.08-.758.35-.416.489-.94.389-1.476-.228-1.22-1.682-2.509-4.715-4.177l-.1-.055L50 17.044z"/></g></svg><text x="356" y="380" data-d="title">S3</text><text x="356" y="396" data-d="detail">objects, by HTTPS</text></svg></div><figcaption>One machine, many machines, or an API</figcaption></figure>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>EBS</th>
<th>EFS</th>
<th>S3</th>
</tr>
</thead>
<tbody><tr>
<td>What it is</td>
<td>A disk</td>
<td>A shared folder (NFS, Linux)</td>
<td>Objects behind an API</td>
</tr>
<tr>
<td>Who can use it</td>
<td>Normally one instance, in one zone</td>
<td>Thousands of clients, in several zones</td>
<td>Anything that can make a call</td>
</tr>
<tr>
<td>Size</td>
<td>You choose it and pay for all of it</td>
<td>Grows by itself</td>
<td>Grows by itself</td>
</tr>
<tr>
<td>Copy</td>
<td><strong>Snapshots</strong>, kept in S3</td>
<td>AWS Backup</td>
<td>Versioning, replication</td>
</tr>
<tr>
<td>Typical use</td>
<td>A system disk, a database</td>
<td>Shared uploads, big files for Lambda or ECS</td>
<td>Images, backups, data, sites</td>
</tr>
</tbody></table>
</div>
<ul>
<li>An EBS volume lives in <strong>one Availability Zone</strong>. To move it, make a snapshot and create a volume from it elsewhere.</li>
<li><strong>Instance store</strong> is a very fast disk inside some machines. It is <strong>lost</strong> when the instance stops.</li>
<li>A Lambda function can mount <strong>EFS</strong>, through an access point. The function must be in the same VPC. Use it for files too big for <code>/tmp</code> (10 GB at most) or shared by several functions.</li>
</ul>
<h2 id="on-the-exam">On the Exam</h2>
<ul>
<li>&quot;Deploy a web app without managing the infrastructure, but keep access to it&quot; → Elastic Beanstalk.</li>
<li>&quot;No loss of capacity and the quickest rollback&quot; → immutable.</li>
<li>&quot;Lowest cost, a short stop is fine&quot; → all at once.</li>
<li>&quot;The code on EC2 gets <code>Unable to locate credentials</code>&quot; → attach an instance profile.</li>
<li>&quot;Several instances in different zones need the same files&quot; → EFS.</li>
<li>&quot;Scale workers with the queue&quot; → messages per instance, not CPU.</li>
</ul>
`,headings:[{id:`where-to-run-it`,text:`Where to Run It`},{id:`ec2-what-a-developer-must-know`,text:`EC2: What a Developer Must Know`},{id:`elastic-beanstalk`,text:`Elastic Beanstalk`},{id:`amplify`,text:`Amplify`},{id:`cloudshell`,text:`CloudShell`},{id:`where-to-keep-files`,text:`Where to Keep Files`},{id:`on-the-exam`,text:`On the Exam`}],parents:[],related:[{title:`Kiro Explained: Specs, Steering, Hooks and MCP on AWS`,description:`Learn how Kiro, AWS's AI coding tool, works: specs with requirements, design and tasks, steering files, hooks, MCP servers, the command line, and how to use it safely on an AWS project.`,date:`2026-12-27`,urlPath:`/blog/aws/kiro-explained/`},{title:`AI-Assisted Development on AWS: Code, Tests, Pipelines and Troubleshooting`,description:`Where AI tools help a developer on AWS, from specs and code review to tests, pipelines and incident analysis, how to work with them safely, and what the DVA-C03 exam expects you to know.`,date:`2026-12-25`,urlPath:`/blog/aws/ai-assisted-development-on-aws/`},{title:`Amazon API Gateway Explained: REST, HTTP and WebSocket APIs`,description:`Choose between REST, HTTP and WebSocket APIs, connect them to Lambda, use stages and stage variables, protect them with authorizers and throttling, cache answers, and fix CORS, 502 and 504 errors.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-api-gateway-explained/`},{title:`Amazon CloudWatch for Developers: Structured Logs, Custom Metrics and Alarms`,description:`Write JSON logs you can search with Logs Insights, publish custom metrics with the embedded metric format, choose good alarms, and know the Lambda, SQS, API Gateway and DynamoDB metrics that matter.`,date:`2026-12-25`,urlPath:`/blog/aws/amazon-cloudwatch-for-developers/`}],relatedPages:[{title:`AWS Networking, Compute and Analytics Quiz (DVA-C03)`,description:`Exam-style questions on VPC endpoints, load balancers, Route 53, WAF, Elastic Beanstalk, EC2, EFS, Amplify, Athena, OpenSearch and Aurora.`,urlPath:`/quiz/aws-networking-and-compute/`},{title:`Learn AWS Developer Associate`,description:`A step-by-step path to pass the AWS Certified Developer – Associate exam (DVA-C03): Lambda, DynamoDB, S3, messaging, networking, Bedrock and Kiro, security, CI/CD, monitoring and tuning, following the four domains of the exam guide.`,urlPath:`/learning-paths/aws-developer-associate/`},{title:`AWS Developer Associate Practice Exam (DVA-C03)`,description:`Free AWS Certified Developer – Associate (DVA-C03) practice exam: 65 timed scenario questions in 130 minutes, weighted like the exam guide's four domains, with a score by domain and an explanation for every answer.`,urlPath:`/exams/aws-developer-associate/`}]},learningPaths:[{slug:`aws-developer-associate`,name:`AWS Developer Associate`,href:`/blog/aws/aws-compute-and-storage-for-developers/`,stepNumber:21,stepCount:67,stageNumber:4,stageTitle:`Networking, Compute and Analytics`,previous:{href:`/learning-paths/aws-developer-associate/aws-networking-for-developers/`,title:`AWS Networking for Developers: VPC, Load Balancers, Route 53, PrivateLink and WAF`},next:{href:`/learning-paths/aws-developer-associate/aws-search-and-analytics-for-developers/`,title:`Athena, OpenSearch, Aurora and Amazon Quick: Search and Analytics for Developers`}}]})})}));