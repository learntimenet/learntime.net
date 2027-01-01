const e=5e4;function t(t,n=`The output is cut here: it's too long.`){let r=null,i=0,a=!1,o=-1/0,s=()=>{r&&t(r),r=null,o=performance.now()};return{add:({stream:t,text:c})=>{if(t===`stdout`){if(a)return;i+=c.length,i>e&&(a=!0,c=`${c.slice(0,e-i)}\n… ${n}\n`)}r&&r.stream!==t&&s(),r={stream:t,text:(r?.text??``)+c},(a||performance.now()-o>100)&&s()},flush:s}}const n=e=>e===``?[]:e.replace(/\n$/,``).split(`
`);function r(e){let t=e.runPython(`
import contextlib, io, json, linecache, sys, traceback, types


def _numpy():
    # Only the NumPy playground has it: elsewhere, the import fails.
    try:
        import numpy
        return numpy
    except ImportError:
        return None


def _same_array(np, got, expected):
    # A list isn't an array, but 3 and np.int64(3) are the same answer.
    if isinstance(got, np.ndarray) != isinstance(expected, np.ndarray):
        return False
    got, expected = np.asarray(got), np.asarray(expected)
    if got.shape != expected.shape:
        return False
    if (got.dtype.kind == "b") != (expected.dtype.kind == "b"):
        return False
    if got.dtype.kind in "iufc" and expected.dtype.kind in "iufc":
        # Two right formulas can differ by a rounding error.
        return bool(np.allclose(got, expected, equal_nan=True))
    return bool(np.array_equal(got, expected))


def _same(got, expected, np=None):
    if np and isinstance(got, tuple) and isinstance(expected, tuple):
        return len(got) == len(expected) and all(
            _same(a, b, np) for a, b in zip(got, expected)
        )
    if np and any(isinstance(v, (np.ndarray, np.generic)) for v in (got, expected)):
        return _same_array(np, got, expected)
    # 1 == True in Python, but it isn't the answer to a yes or no question.
    if isinstance(got, bool) != isinstance(expected, bool):
        return False
    return got == expected


def _short(value):
    text = repr(value)
    return text if len(text) <= 200 else text[:200] + "…"


def _check(namespace, check, np):
    expected = eval(check["expected"], {"np": np})
    if np:
        # The call can build arrays. The program still needs its own import.
        namespace = {**namespace, "np": np}
    try:
        with contextlib.redirect_stdout(io.StringIO()):
            got = eval(check["call"], namespace)
            passed = bool(_same(got, expected, np))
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
    checks = json.loads(checks)
    np = _numpy() if ok and checks else None
    results = [_check(module.__dict__, check, np) for check in checks] if ok else []
    with contextlib.suppress(Exception):
        sys.stdout.flush()
        sys.stderr.flush()
    return json.dumps({"ok": ok, "checks": results})


_run
`,{globals:e.toPy({})});return async({code:r,input:i,checks:a},o)=>{let s=n(i);e.setStdin({stdin:()=>s.shift()});let c=e=>{let t=new TextDecoder;return{write:n=>(o({stream:e,text:t.decode(n,{stream:!0})}),n.length)}};e.setStdout(c(`stdout`)),e.setStderr(c(`stderr`));let l=performance.now(),u=JSON.stringify(a),d=`Suspending`in WebAssembly?await t.callPromising(r,u):t(r,u);return{...JSON.parse(d),milliseconds:Math.round(performance.now()-l)}}}async function i(e,t){let n=t=>Object.values(e.loadedPackages).includes(t),r=t.filter(e=>!n(e));if(r.length===0)return;await e.loadPackage(r,{messageCallback:()=>{},errorCallback:()=>{}});let i=r.filter(e=>!n(e));if(i.length>0)throw Error(`Couldn't load ${i.join(`, `)}`)}const a=e=>self.postMessage(e),o=async()=>{let e=`${self.location.origin}/assets/pyodide/314.0.8/`,{loadPyodide:t}=await import(`${e}pyodide.mjs`),n=await t({indexURL:e});return{pyodide:n,run:r(n)}};let s=null;self.onmessage=async e=>{try{s??=o();let{pyodide:n,run:r}=await s;await i(n,e.data.packages??[]),a({type:`ready`});let c=t(e=>a({type:`output`,output:e}),e.data.cutNote),l=await r(e.data,c.add);c.flush(),a({type:`done`,result:l})}catch{s=null,a({type:`failed`})}};