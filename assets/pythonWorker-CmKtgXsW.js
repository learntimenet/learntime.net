const e=5e4;function t(t){let n=null,r=0,i=!1,a=-1/0,o=()=>{n&&t(n),n=null,a=performance.now()};return{add:({stream:t,text:s})=>{if(t===`stdout`){if(i)return;r+=s.length,r>e&&(i=!0,s=`${s.slice(0,e-r)}\n… The output is cut here: it's too long.\n`)}n&&n.stream!==t&&o(),n={stream:t,text:(n?.text??``)+s},(i||performance.now()-a>100)&&o()},flush:o}}const n=e=>e===``?[]:e.replace(/\n$/,``).split(`
`);function r(e){let t=e.runPython(`
import contextlib, io, json, linecache, sys, traceback, types


def _same(got, expected):
    # 1 == True in Python, but it isn't the answer to a yes or no question.
    if isinstance(got, bool) != isinstance(expected, bool):
        return False
    return got == expected


def _short(value):
    text = repr(value)
    return text if len(text) <= 200 else text[:200] + "…"


def _check(namespace, check):
    expected = eval(check["expected"], {})
    try:
        with contextlib.redirect_stdout(io.StringIO()):
            got = eval(check["call"], namespace)
            passed = bool(_same(got, expected))
            shown = _short(got)
    except BaseException as error:
        passed = False
        shown = "".join(traceback.format_exception_only(error)).strip().split("\\n")[-1]
    return {**check, "passed": passed, "got": shown}


def _run(code, checks):
    module = types.ModuleType("__main__")
    module.__file__ = "main.py"
    sys.modules["__main__"] = module
    linecache.clearcache()
    linecache.cache["main.py"] = (len(code), None, code.splitlines(True), "main.py")
    ok = True
    try:
        exec(compile(code, "main.py", "exec"), module.__dict__)
    except SystemExit as error:
        if error.code not in (None, 0):
            ok = False
            if not isinstance(error.code, int):
                print(error.code, file=sys.stderr)
    except BaseException as error:
        ok = False
        trace = error.__traceback__.tb_next if error.__traceback__ else None
        traceback.print_exception(type(error), error, trace)
    results = [_check(module.__dict__, check) for check in json.loads(checks)] if ok else []
    with contextlib.suppress(Exception):
        sys.stdout.flush()
        sys.stderr.flush()
    return json.dumps({"ok": ok, "checks": results})


_run
`,{globals:e.toPy({})});return async({code:r,input:i,checks:a},o)=>{let s=n(i);e.setStdin({stdin:()=>s.shift()});let c=e=>{let t=new TextDecoder;return{write:n=>(o({stream:e,text:t.decode(n,{stream:!0})}),n.length)}};e.setStdout(c(`stdout`)),e.setStderr(c(`stderr`));let l=performance.now(),u=JSON.stringify(a),d=`Suspending`in WebAssembly?await t.callPromising(r,u):t(r,u);return{...JSON.parse(d),milliseconds:Math.round(performance.now()-l)}}}const i=e=>self.postMessage(e),a=async()=>{let e=`${self.location.origin}/assets/pyodide/314.0.8/`,{loadPyodide:t}=await import(`${e}pyodide.mjs`);return r(await t({indexURL:e}))};let o=null;self.onmessage=async e=>{try{o??=a();let n=await o;i({type:`ready`});let r=t(e=>i({type:`output`,output:e})),s=await n(e.data,r.add);r.flush(),i({type:`done`,result:s})}catch{o=null,i({type:`failed`})}};