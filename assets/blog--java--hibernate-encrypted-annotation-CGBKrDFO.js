import{j as e,t}from"./LoaderHider-v6nYwEk9.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-DzXQCTs0.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`Hibernate @Encrypted: Encrypt Database Columns with One Annotation`,description:`Hibernate ORM 8.1 adds @Encrypted, which stores a String or byte[] field as AES-256 ciphertext using the database's own encryption functions. How to set the key, what lands in the column, blind indexes for fast lookups, database setup and the limits to know.`,date:`2026-12-12`,urlPath:`/blog/java/hibernate-encrypted-annotation/`,html:`<p>A table holds national ID numbers, IBANs or medical notes. Disk encryption protects a stolen hard drive, but not a database dump, a leaked backup or a curious person with read access. You want the column itself to hold ciphertext. Until now, Hibernate made you write that by hand with <code>@ColumnTransformer</code> or a JPA <code>AttributeConverter</code>. Hibernate ORM 8.1 adds one annotation for it: <code>@Encrypted</code>.</p>
<blockquote>
<p><strong>Version note:</strong> <code>@Encrypted</code> is new in Hibernate ORM 8.1 and marked <code>@Incubating</code>, so its details may still change. This article follows the 8.1 sources and user guide as of December 2026.</p>
</blockquote>
<h2 id="the-short-version">The Short Version</h2>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> org.hibernate.annotations.Encrypted;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Entity</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">public</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> class</span><span style="color:#953800;--shiki-dark:#FFA657"> Customer</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Id</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">GeneratedValue</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    Long</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> id;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    String</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> name;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Encrypted</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Column</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">name</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "national_id"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    String</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> nationalId;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span>hibernate.encryption.key=\${DB_ENCRYPTION_KEY}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>That&#39;s it. In Java, <code>nationalId</code> holds plain text as usual. In the database, the <code>national_id</code> column holds binary ciphertext. Hibernate wraps every write in the database&#39;s encrypt function and every read in its decrypt function, so your code never sees the difference.</p>
<p><code>@Encrypted</code> works on fields or getters of type <code>String</code> or <code>byte[]</code>.</p>
<h2 id="how-it-works">How It Works</h2>
<p>The encryption doesn&#39;t happen in Java. Hibernate puts the database&#39;s own functions into the SQL it generates and sends the key as a JDBC parameter. On PostgreSQL, a write looks roughly like this:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">insert into</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> customer (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">name</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, national_id, id)</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">values</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (?, pgp_sym_encrypt(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">cast</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(? </span><span style="color:#CF222E;--shiki-dark:#FF7B72">as</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> text</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">), </span><span style="color:#0550AE;--shiki-dark:#79C0FF">cast</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(? </span><span style="color:#CF222E;--shiki-dark:#FF7B72">as</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> text</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">), </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">'cipher-algo=aes256'</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">), ?)</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>and a read uses <code>pgp_sym_decrypt(national_id, ?)</code>. This works everywhere Hibernate writes or reads the attribute:</p>
<ul>
<li><code>persist()</code>, dirty-checking updates and <code>find()</code></li>
<li>HQL and Criteria queries, including <code>where</code>, <code>order by</code> and <code>select</code></li>
<li>HQL <code>insert</code> and <code>update</code> statements</li>
</ul>
<p>So <code>where c.nationalId = :id</code> compares the decrypted value with your parameter. You write queries against plain text, exactly as before.</p>
<h2 id="setting-the-key">Setting the Key</h2>
<p>The key is 32 random bytes (256 bits), Base64-encoded. It&#39;s a cryptographic key, not a password you make up. Generate it once:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#953800;--shiki-dark:#FFA657">openssl</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> rand</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> -base64</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> 32</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>or in Java:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">byte</span><span style="color:#953800;--shiki-dark:#FFA657">[] </span><span style="color:#1F2328;--shiki-dark:#E6EDF3">key</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> byte</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">[</span><span style="color:#0550AE;--shiki-dark:#79C0FF">32</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">];</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> SecureRandom</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">().</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">nextBytes</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key);</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">System.out.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">println</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(Base64.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getEncoder</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">().</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">encodeToString</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(key));</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Then keep it in a secret manager or a Java <code>KeyStore</code>, and pass it in at startup. Never put it in Java code, in <code>persistence.xml</code> or in Git. With Spring Boot, any <code>hibernate.*</code> setting goes under <code>spring.jpa.properties</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#116329;--shiki-dark:#7EE787">spring</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">  jpa</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">    properties</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">:</span></span>
<span class="line"><span style="color:#116329;--shiki-dark:#7EE787">      hibernate.encryption.key</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">\${DB_ENCRYPTION_KEY}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Hibernate leaves the key out of its bind-value logs, so turning on SQL parameter logging doesn&#39;t print it.</p>
<h3 id="loading-the-key-from-a-vault">Loading the Key From a Vault</h3>
<p>If the key lives in a key management service, implement <code>EncryptionKeyProvider</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">public</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> class</span><span style="color:#953800;--shiki-dark:#FFA657"> VaultKeyProvider</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> implements</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> EncryptionKeyProvider</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    @</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Override</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">    public</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> byte</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">[] </span><span style="color:#8250DF;--shiki-dark:#D2A8FF">getKey</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">        return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> vault.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">readKey</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"hibernate"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">); </span><span style="color:#6E7781;--shiki-dark:#8B949E">// 32 random bytes</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    }</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Register it with <code>hibernate.encryption.key_provider=com.example.VaultKeyProvider</code>. When a provider is set, <code>hibernate.encryption.key</code> is ignored. Hibernate asks for the key once, at startup, and only if some entity has an <code>@Encrypted</code> attribute.</p>
<p><strong>Lose the key and you lose the data.</strong> Keep it, and its backups, for as long as the encrypted rows exist. Every application that reads the same columns needs the same key.</p>
<h2 id="what-the-column-holds">What the Column Holds</h2>
<p>Encryption is randomized: saving the same value twice gives two different ciphertexts, so nobody can spot equal values by comparing columns.</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Database</th>
<th>Functions used</th>
<th>Setup needed</th>
</tr>
</thead>
<tbody><tr>
<td>PostgreSQL</td>
<td><code>pgp_sym_encrypt</code> / <code>pgp_sym_decrypt</code> (AES-256)</td>
<td>The <code>pgcrypto</code> extension, in a schema on the search path</td>
</tr>
<tr>
<td>MySQL</td>
<td>Built-in AES functions, AES-256-CBC</td>
<td>Every connection must set <code>block_encryption_mode=&#39;aes-256-cbc&#39;</code></td>
</tr>
<tr>
<td>MariaDB 11.2 or newer</td>
<td>Built-in AES functions with an explicit mode</td>
<td>None</td>
</tr>
<tr>
<td>Oracle</td>
<td><code>DBMS_CRYPTO</code>, AES-256-CBC</td>
<td><code>EXECUTE</code> permission on <code>SYS.DBMS_CRYPTO</code></td>
</tr>
<tr>
<td>SQL Server 2017 or newer</td>
<td><code>EncryptByPassPhrase</code> / <code>DecryptByPassPhrase</code></td>
<td>None</td>
</tr>
</tbody></table>
</div>
<p>On every database, the stored value starts with one byte for the key version (always <code>1</code> for now), then the ciphertext. PostgreSQL&#39;s OpenPGP format is already authenticated. MySQL, MariaDB, Oracle and SQL Server only offer unauthenticated encryption, so Hibernate adds its own protection: a random 16-byte block in front (it acts as the IV), the value, and an HMAC-SHA256 of the value at the end.</p>
<p>The result: <strong>reading a value that was changed in the database, or encrypted with another key, fails with an error</strong> instead of returning garbage.</p>
<h2 id="blind-indexes-for-fast-lookups">Blind Indexes for Fast Lookups</h2>
<p>There&#39;s a catch with <code>where c.nationalId = :id</code>: the database has to decrypt every row to compare, and an index on ciphertext is useless. For a lookup column like an email, that&#39;s a full table scan on every login.</p>
<p>A <strong>blind index</strong> fixes it. Name an extra column with <code>indexColumn</code>:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Encrypted</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">indexColumn</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "email_hmac"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">@</span><span style="color:#CF222E;--shiki-dark:#FF7B72">Column</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">name</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "email"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">unique</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> true</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">)</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">String</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> email;</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Now the table has two columns:</p>
<ul>
<li><code>email</code> holds the ciphertext.</li>
<li><code>email_hmac</code> holds an HMAC-SHA256 of the value, with a key derived from your key plus the table and column name.</li>
</ul>
<p>Hibernate fills <code>email_hmac</code> on every write. For <code>=</code>, <code>&lt;&gt;</code>, <code>in</code> and <code>is distinct from</code>, it compares the HMAC of your parameter with <code>email_hmac</code> instead of decrypting, so the database can use an index. Hibernate creates that index for you, and with <code>unique = true</code> or <code>@NaturalId</code> the unique constraint goes on the blind index. Loading by natural id uses it too.</p>
<p>Other operations still decrypt every row: <code>like</code>, <code>order by</code>, <code>&lt;</code> and <code>&gt;</code>. And the match is exact, byte for byte: <code>Alice@Example.com</code> and <code>alice@example.com</code> are different values, whatever the database collation says. Normalize values (for example, lowercase emails) before you save them.</p>
<h3 id="when-a-blind-index-is-a-bad-idea">When a Blind Index Is a Bad Idea</h3>
<p>The blind index can&#39;t be reversed, but it shows <strong>which rows hold equal values and how often each value occurs</strong>. That&#39;s fine for values that are mostly unique: emails, national IDs, account numbers. It&#39;s dangerous for values with few options. If a <code>country</code> column has a blind index, an attacker can count the rows per hash, guess that the most common one is your home country, and so on. Never put a blind index on statuses, country codes, genders or other enum-like strings.</p>
<p>Renaming the table or the column changes the derived key, so the blind index has to be computed again. The same query fills in the blind index for existing rows when you add <code>indexColumn</code> later:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">update</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> Customer </span><span style="color:#CF222E;--shiki-dark:#FF7B72">set</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> email </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> email</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>(That&#39;s HQL, run through Hibernate, not native SQL.)</p>
<h2 id="what-it-does-not-protect">What It Does Not Protect</h2>
<p><code>@Encrypted</code> protects the column <strong>at rest in the database</strong>. It&#39;s not end-to-end encryption:</p>
<ul>
<li><strong>The database sees plain text and the key.</strong> Both travel in the SQL statement. Use TLS for the JDBC connection, or anyone on the network can read them.</li>
<li><strong>Your application holds plain text.</strong> Entity fields, the second-level cache, query parameters and your own logs can all contain it.</li>
<li><strong>Native SQL skips it.</strong> A native <code>insert</code> writes plain text to an encrypted column, and doesn&#39;t update the blind index. A native <code>select</code> returns ciphertext.</li>
<li><strong>Ciphertext isn&#39;t tied to its row.</strong> Someone with write access can copy the encrypted value from one row (or one encrypted column) to another, and Hibernate won&#39;t notice. It only detects ciphertext that was changed or encrypted with another key.</li>
</ul>
<h2 id="limits-and-migration">Limits and Migration</h2>
<ul>
<li><strong>Column size.</strong> Ciphertext is longer than the value. Oracle stores it as <code>RAW(2000)</code>, which leaves 1,935 bytes of UTF-8 text (32,703 with <code>MAX_STRING_SIZE=EXTENDED</code>). SQL Server uses <code>varbinary(8000)</code>, which leaves 7,911 bytes, and strings count as UTF-16, so two bytes per character for most text.</li>
<li><strong>Existing data isn&#39;t converted.</strong> Adding <code>@Encrypted</code> to a column that already holds plain text needs a data migration you write yourself.</li>
<li><strong>No key rotation.</strong> Changing the key makes old rows unreadable. To rotate, you must decrypt with the old key and encrypt with the new one in a migration. The key-version byte leaves room for rotation later, but Hibernate doesn&#39;t do it today.</li>
</ul>
<h2 id="encrypted-vs-the-old-ways">@Encrypted vs the Old Ways</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th>Approach</th>
<th>Where it encrypts</th>
<th>Queries on plain text</th>
<th>Fast equality lookups</th>
<th>Work for you</th>
</tr>
</thead>
<tbody><tr>
<td><code>AttributeConverter</code></td>
<td>In Java</td>
<td>No</td>
<td>Only with deterministic encryption</td>
<td>Write the crypto yourself</td>
</tr>
<tr>
<td><code>@ColumnTransformer</code></td>
<td>In the database</td>
<td>Yes</td>
<td>No</td>
<td>Write SQL per database, pass the key</td>
</tr>
<tr>
<td><code>@Encrypted</code></td>
<td>In the database</td>
<td>Yes</td>
<td>Yes, with <code>indexColumn</code></td>
<td>One annotation and a key</td>
</tr>
</tbody></table>
</div>
<p>An <code>AttributeConverter</code> keeps plain text away from the database, which some setups need. Its downside is that the database only sees ciphertext, so <code>like</code>, sorting and range queries can&#39;t work at all. <code>@Encrypted</code> is the easier choice when you trust the database server but not everyone who can read its data and backups.</p>
<h2 id="in-short">In Short</h2>
<ol>
<li><code>@Encrypted</code> (Hibernate 8.1, incubating) stores a <code>String</code> or <code>byte[]</code> attribute as AES-256 ciphertext, using the database&#39;s own functions.</li>
<li>Give it a random 32-byte key, Base64-encoded, through <code>hibernate.encryption.key</code> or an <code>EncryptionKeyProvider</code>. Keep the key in a secret store, forever.</li>
<li>Queries keep working on plain text, but comparisons decrypt every row.</li>
<li>Add <code>indexColumn</code> for a blind index, so <code>=</code> and <code>in</code> can use an index, but only on mostly unique values.</li>
<li>Use TLS for the JDBC connection, avoid native SQL on encrypted columns, and plan migrations for existing data and key changes yourself.</li>
</ol>
`,headings:[{id:`the-short-version`,text:`The Short Version`},{id:`how-it-works`,text:`How It Works`},{id:`setting-the-key`,text:`Setting the Key`},{id:`what-the-column-holds`,text:`What the Column Holds`},{id:`blind-indexes-for-fast-lookups`,text:`Blind Indexes for Fast Lookups`},{id:`what-it-does-not-protect`,text:`What It Does Not Protect`},{id:`limits-and-migration`,text:`Limits and Migration`},{id:`encrypted-vs-the-old-ways`,text:`@Encrypted vs the Old Ways`},{id:`in-short`,text:`In Short`}],parents:[],related:[{title:`SOLID Principles, Explained with Java Examples`,description:`The five SOLID principles of object-oriented design in plain English. Single responsibility, open/closed, Liskov substitution, interface segregation and dependency inversion, each with a Java example that breaks it and a fix, plus when not to apply them.`,date:`2026-12-04`,urlPath:`/blog/java/solid-principles-explained/`},{title:`Spring @Transactional, Explained (and Why It Sometimes Does Nothing)`,description:`How @Transactional works in Spring Boot, the proxy behind it, which exceptions roll back, propagation and readOnly, and the classic traps where the annotation is silently ignored, with a fix for each.`,date:`2026-12-02`,urlPath:`/blog/java/spring-transactional-explained/`},{title:`How HashMap Works in Java: Buckets, Hashing, Resizing and Trees`,description:`What happens inside a Java HashMap when you call put and get. Buckets, the hash function, collisions, the 0.75 load factor, resizing, tree bins since Java 8, and the bugs that come from broken equals and hashCode.`,date:`2026-11-30`,urlPath:`/blog/java/how-hashmap-works-in-java/`},{title:`Dockerize a Spring Boot App: Dockerfile and Docker Compose With PostgreSQL`,description:`Package a Spring Boot app in a small, fast-building Docker image with a multi-stage Dockerfile, run it next to PostgreSQL with Docker Compose, and avoid the usual mistakes with localhost, memory and root users.`,date:`2026-11-29`,urlPath:`/blog/java/dockerize-a-spring-boot-app/`}],relatedPages:[{title:`Databases and JPA interview questions`,description:`Practice database and JPA interview questions on the N+1 problem, lost updates and locking, Hibernate caches, indexes, and ACID, with clear answers and code.`,urlPath:`/interview/databases-jpa/`},{title:`Base64 Encoder and Decoder`,description:`Encode text to Base64 and decode Base64 back to text online for free. Supports UTF-8 and emoji, and the URL-safe alphabet used in JWTs. Runs in your browser.`,urlPath:`/tools/base64/`},{title:`Hash Generator`,description:`Generate MD5, SHA-1, SHA-256, SHA-384 and SHA-512 hashes of text or files online for free, and check a file against its checksum. Runs in your browser.`,urlPath:`/tools/hash-generator/`},{title:`Spring Boot Quiz`,description:`Test your Spring and Spring Boot knowledge: dependency injection, beans and scopes, auto-configuration, REST controllers, transactions and profiles.`,urlPath:`/quiz/spring/`}]}})})}));