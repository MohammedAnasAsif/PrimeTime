export interface AuthorizedVideo {id:string;title:string;url:string;rights:string}
export const demo:AuthorizedVideo={id:'demo-flower',title:'Flower demo',url:'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',rights:'CC0 demo material'};
export interface PlaybackProvider {name:string;resolve:(id:string)=>Promise<AuthorizedVideo|null>}
export const demoProvider:PlaybackProvider={name:'Demo',async resolve(id){return id===demo.id?demo:null}};
