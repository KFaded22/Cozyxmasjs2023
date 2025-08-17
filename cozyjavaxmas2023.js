/*
** Navbar Autohider
*/
$("#navbar-autohide").remove()
;(function(){
 
if($("#navbar-autohide").length)
    return
 
$("<style>")
    .prop("id","navbar-autohide")
    .attr("type","text/css")
    .appendTo("head")
    .text("\
\
@media screen and (min-width: 1024px){\
    nav.navbar:not(:hover) { opacity: 0.15; transition: opacity .5s ease-out;}\
    nav.navbar:hover { opacity: 1.00; transition: opacity .3s ease-out;}\
}\
\
");
 
})();


setInterval(function(){
    USEROPTS.sort_rank = 1;
    USEROPTS.sort_afk = 1;
    USEROPTS.layout = "fluid";
},1000);

// Taima CyTube compatibility
var IGNORE_SCROLL_EVENT = false;
function stripImages(msg){ return msg; } 


/*!
**|  CyTube Channel: Cozy Internal Script
**|
**|  All code written by Xaekai except where otherwise noted.
**|  Copyright 2014-2016 All Rights Reserved
**|
**@preserve
*/
if(!this[CHANNEL.name]){this[CHANNEL.name]={}}if(!this[CHANNEL.name].branding){this[CHANNEL.name].branding=$(".navbar-brand").html("").css({"background-image":'url("https://files.catbox.moe/trxzc8.png")',"background-size":"100%","min-width":"110px","background-repeat":"no-repeat","background-position":"center center"})}if(!this[CHANNEL.name].favicon){this[CHANNEL.name].favicon=$("<link/>").prop("id","favicon").attr("rel","shortcut icon").attr("type","image/png").attr("sizes","64x64").attr("href"," ").appendTo("head")}/*!
**|   Xaekai's Sequenced Module Loader
**|
**@preserve
*/

({
    options: {
        designator: {
            prefix: 'Deedite-',
            delay:  90 * 1000
        },
        playlist: {
            collapse      : true,
            hidePlaylist  : true,
            inlineBlame   : true,
            moveReporting : false,
            quickQuality  : true,
            recentMedia   : true,
            simpleLeader  : true,
            syncCheck     : true,
            thumbnails    : true,
            timeEstimates : true,
            volumeControl : true,
        },
        various: {
            notepad     : true,
            emoteToggle : true,
        },
    },
    modules: {
        'settings':   { active: 1, rank: -1, url: "https://resources.pink.horse/js/module_settings.min.js",   done: true },
        'audio':      { active: 1, rank: -1, url: "https://resources.pink.horse/oldjs/external_audiolib.js",        done: true },
        'privmsg':    { active: 1, rank:  1, url: "https://resources.pink.horse/js/module_privmsg.min.js",    done: true },
        'whispers':   { active: 0, rank: -1, url: "https://resources.pink.horse/js/module_whispers.min.js",   done: true },
        'userlist':   { active: 0, rank: -1, url: "https://resources.pink.horse/js/module_userlist.min.js",   done: true },
        'md5hash':    { active: 1, rank: -1, url: "https://resources.pink.horse/js/module_md5.min.js",        done: true },
        'designator': { active: 1, rank: -1, url: "https://resources.pink.horse/js/module_designator.min.js", done: true },
        'playlist':   { active: 1, rank: -1, url: "https://resources.pink.horse/js/module_playlist.min.js",   done: true },
        'playlistdelete': { active: 1, rank:  -1, url: "https://dl.dropboxusercontent.com/s/e7xdjbenm0d2r0r/Playlistbatchdelete.js", done: true },
        'notifier':   { active: 1, rank: -1, url: "https://resources.pink.horse/js/module_alerts.min.js",     done: true },
        'chatline':   { active: 1, rank: -1, url: "https://resources.pink.horse/js/module_chatline.min.js",   done: true },
        'chatext':    { active: 1, rank: -1, url: "https://resources.pink.horse/js/module_chatext.min.js",    done: true },
        'embedmedia': { active: 1, rank: -1, url: "https://resources.pink.horse/js/module_embedmedia.min.js", done: true },
        'unimoji':    { active: 1, rank: -1, url: "https://resources.pink.horse/js/module_unimoji.min.js",    done: true },
        'hotkeys':    { active: 1, rank: -1, url: "https://resources.pink.horse/js/module_hotkeys.min.js",    done: true },
        'layout':     { active: 1, rank: -1, url: "https://resources.pink.horse/js/module_layout.min.js",     done: true },
        'various':    { active: 1, rank: -1, url: "https://resources.pink.horse/js/module_various.min.js",    done: true },

    },

    /*
    ** You generally don't need to touch anything below
    */
    initialize: function(){
        if(CLIENT.modules){ return }else{ CLIENT.modules = this }

        // Backwards compat
        window[CHANNEL.name].modulesOptions = this.options;

        console.info('[XaeModule]', 'Begin Loading.');

        this.index = Object.keys(this.modules);
        this.sequencerLoader();
    },
    sequencerLoader : function (){
        // After first run we curry the previous modules postload hook (the "done")
        // This is mainly used to invoke a cleanup/settings function to 
        //   reassign variables in modules/scripts that don't use module options
        if(this.state.prev){
            setTimeout(this.modules[this.state.prev].done, 0)
            this.state.prev = "";
        }

        if(this.state.pos >= this.index.length){
            return console.info('[XaeModule]', 'Loading Complete.');
        }

        var currKey = this.index[this.state.pos];
        if(this.state.pos < this.index.length){
            if(this.modules[currKey].active){
                if(this.modules[currKey].rank <= CLIENT.rank){
                    console.info('[XaeModule]', 'Loading:', currKey);
                    this.state.prev = currKey;
                    this.state.pos++;
                    $.getScript(this.modules[currKey].url, this.sequencerLoader.bind(this))
                } else {
                    if(this.modules[currKey].rank === 0 && CLIENT.rank === -1){
                        (function(module){
                            socket.once('login', (data)=>{
                                if(data.success){
                                    $.getScript(module.url);
                                }
                            })
                        })(this.modules[currKey])
                    }
                    this.state.pos++;
                    this.sequencerLoader()
                }
            } else {
                this.state.pos++;
                this.sequencerLoader()
            }
        }
    },
    state: { prev: '', pos: 0 },
}).initialize();

$("a#showchansettings").text("Mod Menu");
$(".server-msg-reconnect").text("Welcome Marks");
$(".server-msg-disconnect").text("Fix Your Dial-Up Nigga!");
$("#showsearch").text("Search");
$("#showmediaurl").text("Add");
$("#clearplaylist").text("Clear");
$("#mediarefresh").text("Refresh");
$("#unimojiDropLabel").text("");


function formatUserlistItem(a){var e={name:a.data("name")||"",rank:a.data("rank"),profile:a.data("profile")||{image:"",text:""},leader:a.data("leader")||!1,icon:a.data("icon")||!1,afk:a.data("afk")||!1},s=$(a.children()[1]);s.removeClass(),s.css("font-style",""),s.addClass(getNameColor(e.rank));var t=e.name.replace(/[^\w-]/g,"\\$");s.addClass("userlist-"+t),a.find(".profile-box").remove(),e.afk?a.addClass("userlist_afk"):a.removeClass("userlist_afk"),a.data("meta")&&a.data("meta").muted?a.addClass("userlist_muted"):a.removeClass("userlist_muted"),a.data("meta")&&a.data("meta").smuted?a.addClass("userlist_smuted"):a.removeClass("userlist_smuted");var o=null;s.mouseenter(function(s){o&&o.remove();var t=s.clientY+5,d=s.clientX;o=$("<div/>").addClass("profile-box linewrap").css("top",t+"px").appendTo(a),e.profile.image&&$("<img/>").addClass("profile-image").attr("src",e.profile.image).appendTo(o),$("<strong/>").text(e.name).appendTo(o);var l=a.data("meta")||{};l.ip&&($("<br/>").appendTo(o),$("<em/>").text(l.ip).appendTo(o)),l.aliases&&($("<br/>").appendTo(o),$("<em/>").text("aliases: "+l.aliases.join(", ")).appendTo(o)),$("<hr/>").css("margin-top","5px").css("margin-bottom","5px").appendTo(o),$("<p/>").text(e.profile.text).appendTo(o),$("body").hasClass("synchtube")&&(d-=o.outerWidth()),o.css("left",d+"px")}),s.mousemove(function(a){var e=a.clientY+5,s=a.clientX;$("body").hasClass("synchtube")&&(s-=o.outerWidth()),o.css("left",s+"px").css("top",e+"px")}),s.mouseleave(function(){o.remove()});var d=a.children()[0];d.innerHTML="",e.leader&&$("<span/>").addClass("glyphicon glyphicon-star-empty").appendTo(d),e.afk&&(s.css("font-style","italic"),$("<span/>").addClass("glyphicon glyphicon-time").appendTo(d)),e.icon&&$("<span/>").addClass("glyphicon "+e.icon).prependTo(d)}

// ~~ Old shit. Leave this here, I'll look at it later --Xaekai

//'color_drop_font':  { active: 1, rank: -1, url: "https://storage.googleapis.com/cytube_scripts/color_drop_fontsupport.js",            callback: true },




// var usertheme = document.getElementById("usertheme");
// usertheme.disabled=true;
// usertheme.remove();
// usertheme.href = 'http://cytu.be/css/themes/modern.css';

// var cssId = 'modernCSS';  // you could encode the css path itself to generate id..
// if (!document.getElementById(cssId))
// {
//    var head  = document.getElementsByTagName('head')[0];
//    var link  = document.createElement('link');
//    link.id   = cssId;
//    link.rel  = 'stylesheet';
//    link.type = 'text/css';
//    link.href = 'http://cytu.be/css/themes/modern.css';
//    link.media = 'all';
//    head.appendChild(link);
//    }

$(document).ready(function() {
    // Chat line watermark text
    var watermark = 'Sit Back, Relax, & Chat With Cozy.';
    $('#chatline').attr('placeholder', watermark);

    // toggle scrollables to combat
    // webkit (chrome) css scrollbar styling
    // race condition
    setTimeout(function (){
        // Something you want delayed.
        $("#messagebuffer").toggle().toggle();
        $("#queue").toggle().toggle();
        $("#userlist").toggle().toggle();
    }, 1000);
});

// End of External Script





   
// adding playlist scrolling button

scrollbtn = $('<button id="scroll-btn" class="btn btn-sm btn-default" title="Scroll playlist to current item" />')
  .append('<span class="glyphicon glyphicon-hand-right" />')
  .prependTo("#videocontrols")
  .on("click", function() {
	scrollQueue();
  });