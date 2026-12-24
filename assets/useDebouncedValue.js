import{R as o}from"./react-vendor.js";function s(e,t=300){const[u,c]=o.useState(e);return o.useEffect(()=>{const n=setTimeout(()=>c(e),t);return()=>clearTimeout(n)},[e,t]),u}export{s as u};
