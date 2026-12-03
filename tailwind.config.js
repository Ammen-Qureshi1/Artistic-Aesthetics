module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: { extend: {
    colors: { ivory:"#FAF7F5", pearl:"#F4EFEA", blush:"#F6E8E5", lav:"#E8E0F0", sage:"#E1EBE4", rose:"#C4928E", roseD:"#B07D79", ink:"#2B2426", taupe:"#6E6265", line:"#EBE3DF" },
    fontFamily: { serif:["var(--font-serif)","Georgia","serif"], sans:["var(--font-sans)","system-ui","sans-serif"] }
  } },
  plugins: [],
};
