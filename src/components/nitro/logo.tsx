export function NitroMark({className='nitro-mark'}:{className?:string}) {
 return <svg className={className} viewBox="0 0 48 48" fill="none" aria-label="NitroAI"><path d="M8 37V12h8l15 20V12h9v25h-9L17 18v19H8Z" fill="currentColor"/><path d="m28 4-8 17h9l-8 23 22-29H31l7-11H28Z" fill="currentColor"/><path d="m20 21 6 8 3-8h-9Z" className="fill-background"/></svg>;
}
export function NitroLogo(){return <div className="nitro-logo"><NitroMark/><span>nitro<span className="text-primary">ai</span><span className="text-primary">.</span></span></div>;}
