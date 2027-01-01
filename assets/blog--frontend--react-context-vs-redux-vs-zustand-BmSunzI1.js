import{j as e,t}from"./LoaderHider-PPFAj34h.js";import{n}from"./cn-d6NcfcpF.js";import{t as r}from"./jsx-runtime-By8HlURe.js";import{t as i}from"./BlogArticlePage-BtvtG2Xr.js";var a=n(),o=e(),s=r();(0,o.createRoot)(document.getElementById(`root`)).render((0,s.jsx)(a.StrictMode,{children:(0,s.jsx)(t,{children:(0,s.jsx)(i,{article:{title:`React Context vs Redux vs Zustand: Which State Tool to Use`,description:`When useState is enough, when Context fits, and when Redux Toolkit or Zustand is worth it. The same cart built three ways, why Context re-renders every consumer, and why server data belongs in a query library instead.`,date:`2026-11-30`,urlPath:`/blog/frontend/react-context-vs-redux-vs-zustand/`,html:`<p>Sooner or later, two React components far apart in the tree need the same data: the header shows how many items are in the cart, and the product page adds to it. Passing props through five layers gets old fast, so you look for &quot;global state&quot;, and find Context, Redux, Zustand and a dozen more. They solve different problems. Here is the same cart built three ways, and how to choose.</p>
<h2 id="first-do-you-need-global-state">First, Do You Need Global State?</h2>
<p>Most state isn&#39;t global. Before reaching for a library, check what kind of state you have:</p>
<div data-table-scroll><table>
<thead>
<tr>
<th>Kind of state</th>
<th>Example</th>
<th>Where it belongs</th>
</tr>
</thead>
<tbody><tr>
<td>Local UI state</td>
<td>Is this dropdown open?</td>
<td><code>useState</code> in the component</td>
</tr>
<tr>
<td>Shared by a few nearby components</td>
<td>Selected tab and its panel</td>
<td><code>useState</code> in the closest common parent</td>
</tr>
<tr>
<td>In the URL</td>
<td>Search query, filters, page number</td>
<td>The router&#39;s search params</td>
</tr>
<tr>
<td>Form state</td>
<td>Field values and errors</td>
<td>The form, or a form library</td>
</tr>
<tr>
<td><strong>Server data</strong></td>
<td>Products, the current user&#39;s orders</td>
<td>A query library like TanStack Query</td>
</tr>
<tr>
<td>Truly global client state</td>
<td>Cart, theme, logged-in user, toasts</td>
<td>Context, Redux or Zustand</td>
</tr>
</tbody></table>
</div>
<p>The <strong>server data</strong> row is the big one. In many apps, most of what ended up in Redux was data fetched from an API, with hand-written loading flags and refresh logic. A query library like <strong>TanStack Query</strong> (or RTK Query, or SWR) caches it, deduplicates requests and refetches it for you. Once server data moves there, the global state left is often small. See <a href="/blog/frontend/fetching-data-in-react/">Fetching Data in React</a> for that part.</p>
<h2 id="option-1-context">Option 1: Context</h2>
<p>Context is built into React. It isn&#39;t a state manager: it&#39;s a way to <strong>pass a value down the tree</strong> without props. The state itself still lives in <code>useState</code> or <code>useReducer</code>.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> { createContext, use, useMemo, useState, </span><span style="color:#CF222E;--shiki-dark:#FF7B72">type</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ReactNode } </span><span style="color:#CF222E;--shiki-dark:#FF7B72">from</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "react"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">type</span><span style="color:#953800;--shiki-dark:#FFA657"> Item</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> { </span><span style="color:#953800;--shiki-dark:#FFA657">id</span><span style="color:#CF222E;--shiki-dark:#FF7B72">:</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> string</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">; </span><span style="color:#953800;--shiki-dark:#FFA657">name</span><span style="color:#CF222E;--shiki-dark:#FF7B72">:</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> string</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">; </span><span style="color:#953800;--shiki-dark:#FFA657">price</span><span style="color:#CF222E;--shiki-dark:#FF7B72">:</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> number</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> };</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">type</span><span style="color:#953800;--shiki-dark:#FFA657"> Cart</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> { </span><span style="color:#953800;--shiki-dark:#FFA657">items</span><span style="color:#CF222E;--shiki-dark:#FF7B72">:</span><span style="color:#953800;--shiki-dark:#FFA657"> Item</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">[]; </span><span style="color:#8250DF;--shiki-dark:#D2A8FF">add</span><span style="color:#CF222E;--shiki-dark:#FF7B72">:</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#953800;--shiki-dark:#FFA657">item</span><span style="color:#CF222E;--shiki-dark:#FF7B72">:</span><span style="color:#953800;--shiki-dark:#FFA657"> Item</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#0550AE;--shiki-dark:#79C0FF"> void</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> };</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> CartContext</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> createContext</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;</span><span style="color:#953800;--shiki-dark:#FFA657">Cart</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> |</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> null</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>(</span><span style="color:#0550AE;--shiki-dark:#79C0FF">null</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">export</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> CartProvider</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({ </span><span style="color:#953800;--shiki-dark:#FFA657">children</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }</span><span style="color:#CF222E;--shiki-dark:#FF7B72">:</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> { </span><span style="color:#953800;--shiki-dark:#FFA657">children</span><span style="color:#CF222E;--shiki-dark:#FF7B72">:</span><span style="color:#953800;--shiki-dark:#FFA657"> ReactNode</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [</span><span style="color:#0550AE;--shiki-dark:#79C0FF">items</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#0550AE;--shiki-dark:#79C0FF">setItems</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> useState</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;</span><span style="color:#953800;--shiki-dark:#FFA657">Item</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">[]>([]);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> cart</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> useMemo</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    () </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ({ items, </span><span style="color:#8250DF;--shiki-dark:#D2A8FF">add</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: (</span><span style="color:#953800;--shiki-dark:#FFA657">item</span><span style="color:#CF222E;--shiki-dark:#FF7B72">:</span><span style="color:#953800;--shiki-dark:#FFA657"> Item</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> setItems</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">((</span><span style="color:#953800;--shiki-dark:#FFA657">prev</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> [</span><span style="color:#CF222E;--shiki-dark:#FF7B72">...</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">prev, item]) }),</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    [items],</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  );</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">CartContext</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> value</span><span style="color:#CF222E;--shiki-dark:#FF7B72">={</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">cart</span><span style="color:#CF222E;--shiki-dark:#FF7B72">}</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span><span style="color:#CF222E;--shiki-dark:#FF7B72">{</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">children</span><span style="color:#CF222E;--shiki-dark:#FF7B72">}</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">CartContext</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">export</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> useCart</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> cart</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> use</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(CartContext);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  if</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#CF222E;--shiki-dark:#FF7B72">!</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">cart) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">throw</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> new</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> Error</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"useCart must be used inside CartProvider"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cart;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> CartBadge</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> { </span><span style="color:#0550AE;--shiki-dark:#79C0FF">items</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> } </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> useCart</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">span</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span><span style="color:#CF222E;--shiki-dark:#FF7B72">{</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">items.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">length</span><span style="color:#CF222E;--shiki-dark:#FF7B72">}</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">span</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>(This is React 19 syntax: <code>&lt;CartContext value&gt;</code> and <code>use(CartContext)</code>. In React 18, write <code>&lt;CartContext.Provider value&gt;</code> and <code>useContext(CartContext)</code>.)</p>
<p><strong>The catch: every consumer re-renders when the value changes.</strong> A component that only needs <code>add</code> still re-renders each time <code>items</code> changes, because it reads the same context value. There&#39;s no way to subscribe to part of a context. For a theme or the logged-in user, which rarely change, that&#39;s fine. For state that changes often and is read in many places, it adds up.</p>
<p>Two common fixes: split into several contexts (one for the data, one for the functions), and <code>useMemo</code> the value so the provider&#39;s parent re-rendering doesn&#39;t create a new object each time.</p>
<p><strong>Good for:</strong> values that change rarely (theme, language, current user, feature flags), dependency injection (passing a service or an API client down), and state of one subtree (a form wizard, a compound component).</p>
<h2 id="option-2-redux-toolkit">Option 2: Redux Toolkit</h2>
<p>Redux keeps all global state in one <strong>store</strong>, outside React. Components read it with <strong>selectors</strong> and change it by <strong>dispatching actions</strong>; <strong>reducers</strong> compute the next state. Modern Redux means <strong>Redux Toolkit</strong>, which removed most of the old boilerplate:</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  configureStore,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  createSlice,</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  type</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> PayloadAction,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">} </span><span style="color:#CF222E;--shiki-dark:#FF7B72">from</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "@reduxjs/toolkit"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> { Provider, useDispatch, useSelector } </span><span style="color:#CF222E;--shiki-dark:#FF7B72">from</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "react-redux"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> cartSlice</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> createSlice</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  name: </span><span style="color:#0A3069;--shiki-dark:#A5D6FF">"cart"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">,</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  initialState: { items: [] </span><span style="color:#CF222E;--shiki-dark:#FF7B72">as</span><span style="color:#953800;--shiki-dark:#FFA657"> Item</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">[] },</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  reducers: {</span></span>
<span class="line"><span style="color:#8250DF;--shiki-dark:#D2A8FF">    add</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#953800;--shiki-dark:#FFA657">state</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">, </span><span style="color:#953800;--shiki-dark:#FFA657">action</span><span style="color:#CF222E;--shiki-dark:#FF7B72">:</span><span style="color:#953800;--shiki-dark:#FFA657"> PayloadAction</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;</span><span style="color:#953800;--shiki-dark:#FFA657">Item</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>) {</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">      state.items.</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">push</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(action.payload); </span><span style="color:#6E7781;--shiki-dark:#8B949E">// Immer makes this immutable</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">    },</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  },</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">});</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">export</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> store</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> configureStore</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({ reducer: { cart: cartSlice.reducer } });</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">type</span><span style="color:#953800;--shiki-dark:#FFA657"> RootState</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#953800;--shiki-dark:#FFA657"> ReturnType</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;</span><span style="color:#CF222E;--shiki-dark:#FF7B72">typeof</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> store.getState>;</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">export</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> const</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> { </span><span style="color:#0550AE;--shiki-dark:#79C0FF">add</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> } </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> cartSlice.actions;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> CartBadge</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> count</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> useSelector</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">((</span><span style="color:#953800;--shiki-dark:#FFA657">state</span><span style="color:#CF222E;--shiki-dark:#FF7B72">:</span><span style="color:#953800;--shiki-dark:#FFA657"> RootState</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> state.cart.items.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">length</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">span</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span><span style="color:#CF222E;--shiki-dark:#FF7B72">{</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">count</span><span style="color:#CF222E;--shiki-dark:#FF7B72">}</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">span</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> AddButton</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({ </span><span style="color:#953800;--shiki-dark:#FFA657">item</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }</span><span style="color:#CF222E;--shiki-dark:#FF7B72">:</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> { </span><span style="color:#953800;--shiki-dark:#FFA657">item</span><span style="color:#CF222E;--shiki-dark:#FF7B72">:</span><span style="color:#953800;--shiki-dark:#FFA657"> Item</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> dispatch</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> useDispatch</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">();</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">button</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> onClick</span><span style="color:#CF222E;--shiki-dark:#FF7B72">={</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> dispatch</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(</span><span style="color:#8250DF;--shiki-dark:#D2A8FF">add</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(item))</span><span style="color:#CF222E;--shiki-dark:#FF7B72">}</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>Add&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">button</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#6E7781;--shiki-dark:#8B949E">// At the root: &#x3C;Provider store={store}>&#x3C;App />&#x3C;/Provider></span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p><code>useSelector</code> re-renders the component <strong>only when the value it selected changes</strong>, so <code>AddButton</code> never re-renders when the cart changes, and <code>CartBadge</code> re-renders only when the count does.</p>
<p>What you get for the extra structure:</p>
<ul>
<li><strong>Redux DevTools:</strong> see every action, the state before and after, and jump back in time.</li>
<li><strong>A clear pattern</strong> every developer on the team follows, which matters in large apps.</li>
<li><strong>Middleware</strong> and listeners for side effects, and <strong>RTK Query</strong> for server data in the same store.</li>
</ul>
<p><strong>Good for:</strong> large apps with lots of client state, big teams that want one strict pattern, and apps that benefit from tracing every change.</p>
<h2 id="option-3-zustand">Option 3: Zustand</h2>
<p>Zustand is a small library (about 1 kB) with Redux&#39;s best idea, a store outside React with selectors, and none of the ceremony: no provider, no actions, no reducers.</p>
<div data-code-panel><pre class="shiki shiki-themes github-light-default github-dark-default code-block" tabindex="0"><code><span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">import</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> { create } </span><span style="color:#CF222E;--shiki-dark:#FF7B72">from</span><span style="color:#0A3069;--shiki-dark:#A5D6FF"> "zustand"</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">;</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">type</span><span style="color:#953800;--shiki-dark:#FFA657"> CartState</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> { </span><span style="color:#953800;--shiki-dark:#FFA657">items</span><span style="color:#CF222E;--shiki-dark:#FF7B72">:</span><span style="color:#953800;--shiki-dark:#FFA657"> Item</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">[]; </span><span style="color:#8250DF;--shiki-dark:#D2A8FF">add</span><span style="color:#CF222E;--shiki-dark:#FF7B72">:</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> (</span><span style="color:#953800;--shiki-dark:#FFA657">item</span><span style="color:#CF222E;--shiki-dark:#FF7B72">:</span><span style="color:#953800;--shiki-dark:#FFA657"> Item</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#0550AE;--shiki-dark:#79C0FF"> void</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> };</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">export</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> useCartStore</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> create</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;</span><span style="color:#953800;--shiki-dark:#FFA657">CartState</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>()((</span><span style="color:#953800;--shiki-dark:#FFA657">set</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ({</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">  items: [],</span></span>
<span class="line"><span style="color:#8250DF;--shiki-dark:#D2A8FF">  add</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">: (</span><span style="color:#953800;--shiki-dark:#FFA657">item</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> set</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">((</span><span style="color:#953800;--shiki-dark:#FFA657">state</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> ({ items: [</span><span style="color:#CF222E;--shiki-dark:#FF7B72">...</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">state.items, item] })),</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}));</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> CartBadge</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> count</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> useCartStore</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">((</span><span style="color:#953800;--shiki-dark:#FFA657">state</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> state.items.</span><span style="color:#0550AE;--shiki-dark:#79C0FF">length</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">span</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">></span><span style="color:#CF222E;--shiki-dark:#FF7B72">{</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">count</span><span style="color:#CF222E;--shiki-dark:#FF7B72">}</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">span</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span>
<span class="line"></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">function</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> AddButton</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">({ </span><span style="color:#953800;--shiki-dark:#FFA657">item</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }</span><span style="color:#CF222E;--shiki-dark:#FF7B72">:</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> { </span><span style="color:#953800;--shiki-dark:#FFA657">item</span><span style="color:#CF222E;--shiki-dark:#FF7B72">:</span><span style="color:#953800;--shiki-dark:#FFA657"> Item</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> }) {</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  const</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> add</span><span style="color:#CF222E;--shiki-dark:#FF7B72"> =</span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> useCartStore</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">((</span><span style="color:#953800;--shiki-dark:#FFA657">state</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">) </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> state.add);</span></span>
<span class="line"><span style="color:#CF222E;--shiki-dark:#FF7B72">  return</span><span style="color:#1F2328;--shiki-dark:#E6EDF3"> &#x3C;</span><span style="color:#116329;--shiki-dark:#7EE787">button</span><span style="color:#0550AE;--shiki-dark:#79C0FF"> onClick</span><span style="color:#CF222E;--shiki-dark:#FF7B72">={</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">() </span><span style="color:#CF222E;--shiki-dark:#FF7B72">=></span><span style="color:#8250DF;--shiki-dark:#D2A8FF"> add</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">(item)</span><span style="color:#CF222E;--shiki-dark:#FF7B72">}</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>Add&#x3C;/</span><span style="color:#116329;--shiki-dark:#7EE787">button</span><span style="color:#1F2328;--shiki-dark:#E6EDF3">>;</span></span>
<span class="line"><span style="color:#1F2328;--shiki-dark:#E6EDF3">}</span></span></code></pre><button type="button" data-copy-code><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.75" y="8.75" width="11.5" height="11.5" rx="2.5"/><path d="M15.25 8.75V6.25a2.5 2.5 0 0 0-2.5-2.5h-6.5a2.5 2.5 0 0 0-2.5 2.5v6.5a2.5 2.5 0 0 0 2.5 2.5h2.5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg><span data-copy-tip>Copy</span></button></div><p>Like <code>useSelector</code>, each component re-renders only when what it selected changes. The store also works outside components: <code>useCartStore.getState().add(item)</code> from a WebSocket handler, for example.</p>
<p>One trap in Zustand 5: a selector that <strong>builds a new object</strong> each time, like <code>(s) =&gt; ({ items: s.items, add: s.add })</code>, returns a different value on every call and can cause an infinite render loop. Select one value per call, or wrap the selector in <code>useShallow</code> from <code>zustand/react/shallow</code>.</p>
<p><strong>Good for:</strong> most apps that need a bit of global client state and want it simple. It also has middleware for saving to <code>localStorage</code> (<code>persist</code>) and for Redux DevTools.</p>
<h2 id="side-by-side">Side by Side</h2>
<div data-table-scroll><table>
<thead>
<tr>
<th></th>
<th>Context</th>
<th>Redux Toolkit</th>
<th>Zustand</th>
</tr>
</thead>
<tbody><tr>
<td>Install</td>
<td>Built into React</td>
<td><code>@reduxjs/toolkit</code>, <code>react-redux</code></td>
<td><code>zustand</code></td>
</tr>
<tr>
<td>Provider needed</td>
<td>Yes</td>
<td>Yes, one at the root</td>
<td>No</td>
</tr>
<tr>
<td>Re-renders</td>
<td>Every consumer on any change</td>
<td>Only when the selected value changes</td>
<td>Only when the selected value changes</td>
</tr>
<tr>
<td>Boilerplate</td>
<td>Low for small state</td>
<td>Medium (slices, store, typed hooks)</td>
<td>Very low</td>
</tr>
<tr>
<td>DevTools, time travel</td>
<td>No</td>
<td>Yes, excellent</td>
<td>Through a middleware</td>
</tr>
<tr>
<td>Use outside React</td>
<td>No</td>
<td>Yes (<code>store.getState()</code>)</td>
<td>Yes (<code>useStore.getState()</code>)</td>
</tr>
<tr>
<td>Best at</td>
<td>Rarely changing values, DI</td>
<td>Large apps, big teams, strict flow</td>
<td>Small to medium global state</td>
</tr>
</tbody></table>
</div>
<h2 id="how-to-choose">How to Choose</h2>
<ol>
<li>Move <strong>server data</strong> to TanStack Query (or RTK Query). Move <strong>URL state</strong> to the router.</li>
<li>Keep the rest <strong>local</strong> with <code>useState</code>, lifted to the closest common parent when needed.</li>
<li>For what&#39;s left and <strong>rarely changes</strong> (theme, user, locale), use <strong>Context</strong>.</li>
<li>For global state that <strong>changes often</strong> or is read in many places, use <strong>Zustand</strong>, or <strong>Redux Toolkit</strong> if the app is large, the team wants one strict pattern, or you already use it.</li>
</ol>
<p>You can mix them: an app with TanStack Query for data, Context for the theme and a small Zustand store for the cart is common and perfectly reasonable. Don&#39;t rewrite a working Redux app just to switch tools; both are fine.</p>
`,headings:[{id:`first-do-you-need-global-state`,text:`First, Do You Need Global State?`},{id:`option-1-context`,text:`Option 1: Context`},{id:`option-2-redux-toolkit`,text:`Option 2: Redux Toolkit`},{id:`option-3-zustand`,text:`Option 3: Zustand`},{id:`side-by-side`,text:`Side by Side`},{id:`how-to-choose`,text:`How to Choose`}],parents:[],related:[{title:`Angular Signals Explained: signal, computed, effect and More`,description:`Learn Angular signals with examples. Writable signals, computed values, effects, signal inputs, linkedSignal, converting from RxJS with toSignal, and the mistakes that make a signal not update.`,date:`2026-11-29`,urlPath:`/blog/frontend/angular-signals-explained/`},{title:`useMemo vs useCallback in React: When You Actually Need Them`,description:`What useMemo and useCallback do, the three cases where they help, the many where they don't, how they work with React.memo, and what changes with the React Compiler.`,date:`2026-11-29`,urlPath:`/blog/frontend/usememo-vs-usecallback/`},{title:`CSS Basics: Selectors, the Box Model and Units`,description:`How CSS chooses which styles apply and how big things are. Selectors, the cascade and specificity, the box model with padding, border and margin, box-sizing, display, and when to use px, rem, % and viewport units.`,date:`2026-11-24`,urlPath:`/blog/frontend/css-basics/`},{title:`Fetching Data in React: Loading, Errors and Race Conditions`,description:`Load data from an API in React the right way. A fetch in useEffect with loading and error states, checking response.ok, aborting stale requests to avoid race conditions, a reusable hook, and when to use a library like TanStack Query.`,date:`2026-11-24`,urlPath:`/blog/frontend/fetching-data-in-react/`}],relatedPages:[{title:`Senior React developer interview questions`,description:`Practice the questions asked to a senior React developer: rendering and re-renders, hooks and effects, state and data fetching, performance and the React Compiler, Suspense and React 19, Server Components and streaming, TypeScript, accessibility and testing.`,urlPath:`/interview/senior-react-developer/`},{title:`React Quiz`,description:`Test your React skills: components, props, state, hooks, effects, keys, and how rendering works.`,urlPath:`/quiz/react/`},{title:`React Hooks Cheat Sheet`,description:`Every built-in React hook on one page, with a short example and when to use it: useState, useEffect, useRef, useContext, useReducer, useMemo, useCallback, useId, useTransition, useDeferredValue, React 19's use and useActionState, and custom hooks.`,urlPath:`/blog/cheatsheet/react-hooks/`}]}})})}));