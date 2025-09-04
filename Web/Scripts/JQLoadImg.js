//得到Cookie信息
var Globle_HDNet_Cookie = document.cookie;
Globle_HDNet_Cookie = Globle_HDNet_Cookie.substring(Globle_HDNet_Cookie.indexOf('HDNet=') + 6, 4000);
Globle_HDNet_Cookie = Globle_HDNet_Cookie.substring(0, Globle_HDNet_Cookie.indexOf(';'));


//如果Cookie发生过变化了，则提示，并关闭
function Globle_HDNet_Cookie_Check() {
  var sCookie = document.cookie;
  sCookie = sCookie.substring(sCookie.indexOf('HDNet=') + 6, 4000);
  sCookie = sCookie.substring(0, sCookie.indexOf(';'));
  if (Globle_HDNet_Cookie != sCookie) {
    alert('您在同一浏览器下，登录认证信息发生了变化！\n为了保证信息的正确，本页面将关闭！');
    top.window.opener = null;
    top.window.open('##GetWebRootPath(close.htm)##', '_self');
    top.window.close();
  }
}

//对于顶层窗口，进行Cookie的检查，3秒钟一次
if (window.parentWindow == null) {
  setInterval('Globle_HDNet_Cookie_Check()', 3*1000);
}

//创建DivImg
var s_Run_Div = '<div id="LoadDiv" style="display:none;left:0;top:0;position:absolute;filter:alpha(Opacity=60);-moz-opacity:0.5;opacity: 0.5;background-color:#ffffff;" ></div><div id="LoadImg" style="display:none; position: fixed;" align="center"><img src="/images/loading.gif"><br><font color="blue">数据处理中...</font></div>';

//加载DivImg
document.write(s_Run_Div);

/* 窗口高度 */
var winSize = {
  windowWidth : 0,
  windowHeight : 0,
  pageWidth : 0,
  pageHeight : 0
};
//获取窗口宽度
function getWinSize(){
  var xScroll, yScroll;
  // innerHeight获取的是可视窗口的高度，IE不支持此属性
  if (window.innerHeight && window.scrollMaxY) {
    xScroll = document.body.scrollWidth;
    yScroll = window.innerHeight + window.scrollMaxY;
  } else if (document.body.scrollHeight > document.body.offsetHeight) {// all but Explorer Mac
    xScroll = document.body.scrollWidth;
    yScroll = document.body.scrollHeight;
  } else {// Explorer Mac...would also work in Explorer 6 Strict, Mozilla and Safari
    xScroll = document.body.offsetWidth;
    yScroll = document.body.offsetHeight;
  }

  if (self.innerHeight) {// all except Explorer
    winSize.windowWidth = self.innerWidth;
    winSize.windowHeight = self.innerHeight;
  } else if (document.documentElement && document.documentElement.clientHeight) {// Explorer 6 Strict Mode
    winSize.windowWidth = document.documentElement.clientWidth;
    winSize.windowHeight = document.documentElement.clientHeight;
  } else if (document.body) {// other Explorers
    winSize.windowWidth = document.body.clientWidth;
    winSize.windowHeight = document.body.clientHeight;
  }

  // for small pages with total height less then height of the viewport
  if (yScroll < winSize.windowHeight) {
    winSize.pageHeight = winSize.windowHeight;
  } else {
    winSize.pageHeight = yScroll;
  }

  // for small pages with total width less then width of the viewport
  if (xScroll < winSize.windowWidth) {
    winSize.pageWidth = winSize.windowWidth;
  } else {
    winSize.pageWidth = xScroll;
  }
}
//显示DivImg
function Run_Div_Show() {
  //获取窗口大小
  getWinSize();

  //取出对象
  var jsObjDiv = document.getElementById('LoadDiv');
  var jsObjImg = document.getElementById('LoadImg');

  //Img属性设置
  jsObjImg.style.display = '';
  jsObjImg.style.left = (parseFloat(winSize.windowWidth) / 2) - 15;
  jsObjImg.style.top = (parseFloat(winSize.windowHeight) / 2) - 15;

  //Div属性设置
  jsObjDiv.style.display = '';
  jsObjDiv.style.width = winSize.pageWidth;
  jsObjDiv.style.height = winSize.pageHeight + 30;
  jsObjDiv.disabled = true;
}
//显示DivImg
function Run_Div_hide() {
  //取出对象
  var jsObjDiv = document.getElementById('LoadDiv');
  var jsObjImg = document.getElementById('LoadImg');

  //Img属性设置
  jsObjImg.style.display = 'none';

  //Div属性设置
  jsObjDiv.style.display = 'none';
}

//如果页面宽度 > 600，绑定函数
if (parseFloat(document.body.scrollWidth) > 600) {
  //离开之前加载
  window.onbeforeunload = function() {
    var jsBrowser = navigator.userAgent.toLowerCase();
    var jsIE = jsBrowser.indexOf('msie');
    var jsIEVersion = jsBrowser.substr((jsIE+5),1);
    //IE浏览器
    if (parseFloat(jsIE) >= 0) {
      //IE 8+ 浏览器
      if (jsIEVersion != '6' && jsIEVersion != '7'){
        document.onstop = function(){ 
          Run_Div_Show();
        }
      }
    }
    //非IE浏览器
    else {
      Run_Div_Show();
    }
  }
}