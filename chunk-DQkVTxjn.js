import{Dn as lw,E as ET,In as pw,L as Ig,N as Gg,O as Eg,P as HE,R as Il,Rt as _g,Zn as vl,bn as hw,fn as fw,g as Cw,k as El,ot as OI,q as Li,rn as eC,tn as dw,x as Dg}from"./chunk-CPHy0gbN.js";function _(t,n){t&1&&Dg(0,`div`,4)}function P(t,n){if(t&1&&(El(0,`div`,0)(1,`div`,1)(2,`span`),eC(3),Il(),El(4,`div`,2),Dg(5,`div`,3),lw(6,_,1,0,`div`,4),Il()(),El(7,`div`,5)(8,`h2`),eC(9),Il(),Dg(10,`span`,6),Il()()),t&2){let e=n.$implicit,a=n.$index,g=Cw();OI(3),Gg(g.calculateTimelineDate(e.date)),OI(3),dw(a!=g.timelineEvents.length-1?6:-1),OI(3),Gg(e.title),OI(),_g(`innerHTML`,e.content,HE)}}var d=class t{timelineEvents=[];calculateTimelineDate(n){return new Intl.DateTimeFormat(`en-US`,{year:`numeric`,month:`long`}).format(n)}static ɵfac=function(e){return new(e||t)};static ɵcmp=ET({type:t,selectors:[[`timeline`]],inputs:{timelineEvents:`timelineEvents`},decls:2,vars:0,consts:[[1,`timeline-block`],[1,`timeline-bar-container`],[1,`timeline-bar`],[1,`timeline-node`],[1,`timeline-line`],[1,`timeline-content`],[3,`innerHtml`]],template:function(e,a){e&1&&pw(0,P,11,4,`div`,0,fw),e&2&&hw(a.timelineEvents)},styles:[`.timeline-block[_ngcontent-%COMP%], .timeline-bar-container[_ngcontent-%COMP%]{display:flex}.timeline-bar-container[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{min-width:80px;text-align:right;padding:6px 10px 0 0}.timeline-bar[_ngcontent-%COMP%]{display:inline-block}.timeline-node[_ngcontent-%COMP%]{border:3px solid grey}.timeline-line[_ngcontent-%COMP%]{border:2px solid grey;height:calc(100% - 33px);margin:auto;min-height:30px;width:0}.timeline-node[_ngcontent-%COMP%]{border-radius:18px;border-color:gray;height:25px;width:25px}.timeline-content[_ngcontent-%COMP%]{padding:0 20px 20px;flex-grow:1}.timeline-content[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#d3d3d3}h2[_ngcontent-%COMP%]{margin-top:0}`]})};var E=class t{projectTimeline=[{date:new Date(17996724e5),title:`Senior Flight Software Engineer (Muon Space)`,content:`<p> I am now a flight software
        engineer at Muon Space, writing code for the satellites they create and launch. An example
        of the work they do is making satellites for NASA that detect CO2 in the atmosphere and use
        that to track wildfires around the world in real time. I feel like the work I do now is much
        more aligned with the kind of impact I want to have on the world, and I'm very happy about
        that.</p>`},{date:new Date(17128404e5),title:`Departure from Google, Non-work life goals`,content:`<p>After almost 8 years at Google, I decided to take a leave of absence to ride my
        motorcycle from California to the bottom of South America (<a href="blakewilliams.org/road-to-ushuaia">check it out here!</a>).
        During that trip I had the chance to think about my life and the direction I want my career
        to go in for the rest of it, and I landed on the space industry.</p>`},{date:new Date(16781652e5),title:`Senior Engineer`,content:`<p>Still at Google, I was promoted to L5 for my contributions to the AV/VR efforts
        I'm part of. This is the crossover point at which you are considered a Senior Engineer.</p>`},{date:new Date(162526578e4),title:`AR/VR work (Google)`,content:`<p>Finally within the realm of what I consider to be a dream job, I'm now working
        on things involving the AR/VR tech space. The work involves platform and level support for
        experimental AR glasses.
        <a href="https://youtu.be/lj0bFX9HXeE?t=25s" target="_blank">Here is a direct example of the
        hardware being worked on</a>.</p>
        <p>One of the greatest challenges is creating a device capable of all-day use while
        providing non-trivial and power-intensive functionality. Because there is a hard limit on
        the weight of eyeglasses people are willing to wear all day, consequently hard limits exist
        on maximum possible battery capacity + draw, SoC options, etc\u2026 Additionally, introducing
        new frameworks and libraries to the public creates higher friction to adoption of the
        technology than leveraging ones that already exist and are widely available. Much of the
        specific challenges my team and I faced lie at the intersection of these ideas; immensely
        optimizing performance to support a still-emerging new class of hardware product with
        massive physical constraints not present in headsets, while simultaneously supporting known
        frameworks which application developers can leverage to create the experiences that make the
        hardware worth buying.</p>`},{date:new Date(158068338e4),title:`Play Movies/TV (Google)`,content:`<p>After 2 long years of working on the Maps project, I left the team for the next
        opportunity at the company. I joined the Movies and TV division of Google Play to do a very
        similar subject of work but with a new goal. Similar to the work done for Maps where there
        was a special area dedicated to technical people to upload data to Google (the transit data)
        that improved the product, Google Play has a special section dedicated to movie studios to
        upload movies, TV shows, and other assets for them.</p>
        <p>For example, someone at Warner Bros could potentially log in to upload The Joker when it
        came out, or come back a few weeks later to upload a revised Spanish subtitle track for the
        movie as well.</p>`},{date:new Date(151761138e4),title:`Transit Partners (Google)`,content:`<p>After a little over a year of learning the ropes out of school and contributing,
        I got my first project to lead, and it was called Transit Partners. It was a special section
        of Google Maps accessible only for transit operators, AKA the people who determine the routes
        and timetables of any given cities public transit system. Through this portal I was in charge
        of, they upload data to Google about GPS locations of where their busses stop, timetables of
        when that happen, info about road closures for construction/events, etc... This is done for
        <b>ALL</b> forms of public transportation from buses to trains to subways and everything in
        between. <b>Nearly 100% of all public transit data flows through this tool for use by
        Maps route calculation engines</b></p>
        <p>Although this tool already existed when I started on the project, it had organically grown
        since the inception of Google Maps into a 'messy' and non-optimal experience for users. The
        scope, use cases, and features of Maps had drastically changed but this crucial tool was stuck
        in the past. I was responsible with redesigning it from scratch (but keeping existing data
            storage layers intact) and had the help of 3 other engineers to do it.</p>`},{date:new Date(147544818e4),title:`Joining Google`,content:`After graduating from UC Santa Cruz, I accepted an offer from Google as an engineer,
        to which I started work as a full stack web developer. Work in the video games industry on a
        game I'm passionate about is still something I consider to be a dream job, but based on the
        games industry standards with compensation, work-life balance, project management crunching,
        and uncertain employment, I opted to look for work beyond just game development.`},{date:new Date(146490738e4),title:`Graduating UC Santa Cruz`,content:`After 4 years, I graduated from UC Santa Cruz with a degree in "Computer Science
        with Emphasis in Game Design" which is a fancy way of saying CS degree where all my upper
        division classes were geared towards someone expecting to joining specifically the video games
        industry after schooling.`}];static ɵfac=function(e){return new(e||t)};static ɵcmp=ET({type:t,selectors:[[`career-page`]],decls:6,vars:1,consts:[[`href`,`/contact`],[3,`timelineEvents`]],template:function(e,a){e&1&&(Li(0,`h4`),eC(1,`Feel free to `),Li(2,`a`,0),eC(3,`contact me`),vl(),eC(4,` if you'd like to get in touch!`),vl(),Ig(5,`timeline`,1)),e&2&&(OI(5),Eg(`timelineEvents`,a.projectTimeline))},dependencies:[d],styles:[`timeline[_ngcontent-%COMP%]{display:block;margin:20px 5%}h4[_ngcontent-%COMP%]{text-align:center}`]})};export{E as CareerPage};