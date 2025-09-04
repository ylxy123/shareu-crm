//日期控件整体对象
function Calendar (name, fName){
  var atCalendar = this;

  //当天日期
   var today = new Date();

  //日期分隔符
  this.delimiter = ".";

  //命名
  this.name = name;
  this.fName_Time = fName + "_mInput";
  this.fName_Date = fName + "_Calendar";

  //时间日期属性
  this.timer = null;
  this.fObj = null;
  this.year = new Date().getFullYear();
  this.month = new Date().getMonth();
  this.date = new Date().getDate();
  this.otherInfo = "";

  //调用属性
  this.obj_X = 0;
  this.obj_Y = 0;
  this.gdCtrl = new Object();
  this.dateFormat_ByOrder = '0';


  
  //时间面板的构造  Begin

    //时间面板
    this.timePanel = function() {
      var sMinute_Common = "class=\"m_input\" maxlength=\"2\" name=\""+this.fName_Time+"\" onfocus=\""+this.name+".setFocusObj(this)\" onblur=\""+this.name+".setTime(this)\" onkeyup=\""+this.name+".prevent(this)\" onkeypress=\"if (!/[0-9]/.test(String.fromCharCode(event.keyCode)))event.keyCode=0\" onpaste=\"return false\" ondragenter=\"return false\"";
      var sButton_Common = "class=\"m_arrow\" onfocus=\"this.blur()\" onmouseup=\""+this.name+".controlTime()\" disabled"
      var str = "";
      str += "<table class=\"cal_drawtime\" cellspacing=\"0\" cellpadding=\"0\">"
      str += "<tr>"
      str += "<td nowrap>"
      str += "<b style=\"cursor:hand\" onclick=\""+this.name+".init()\">今天："
      str += ((today.getYear() < 1900) ? (1900 + today.getYear()) : today.getYear()) + this.delimiter + (today.getMonth()*1+1) + this.delimiter + today.getDate()
      str += "</b>&nbsp;</td>"
      str += "<td id='td_Time_Cal_1'>"
      str += "<div class=\"m_frameborder\">"
      str += "<input radix=\"24\"  value=\""+this.formatTime(today.getHours())+"\" "+sMinute_Common+">:"
      str += "<input radix=\"60\"  value=\""+this.formatTime(today.getMinutes())+"\" "+sMinute_Common+">"
      str += "</div>"
      str += "</td>"
      str += "<td id='td_Time_Cal_2'>"
      str += "<table class=\"cal_drawtime\" border=\"0\" cellspacing=\"0\" cellpadding=\"0\">"
      str += "<tr><td><button id=\""+this.fName_Time+"_up\" "+sButton_Common+">5</button></td></tr>"    
      str += "<tr><td><button id=\""+this.fName_Time+"_down\" "+sButton_Common+">6</button></td></tr>"
      str += "</table>"
      str += "</td>"
      str += "</tr>"
      str += "</table>"
      return str;
    }

    //时间格式
    this.formatTime = function(sTime) {
      sTime = ("0"+sTime);
      return sTime.substr(sTime.length-2);
    }

    //时间显示随着系统时间变化而变化
    this.play = function() {
      this.timer = setInterval(this.name+".playback()",1000);
    }

    this.playback = function(){
      var arrDate = [today.getHours(), today.getMinutes(), today.getSeconds()];
      var objMinute = document.getElementsByName(this.fName_Time);
      for (var i=0;i<objMinute.length;i++)
      {
        objMinute[i].value = this.formatTime(arrDate[i])
      }
    }

    //当前时间
    this.prevent = function(obj)
    {
      clearInterval(this.timer);
      this.setFocusObj(obj);
      var value = parseInt(obj.value,10);
      var radix = parseInt(obj.getAttribute('radix'),10)-1;
      if (obj.value>radix||obj.value<0)
      {
        obj.value = obj.value.substr(0,1);
      }
    }

    //操作时间
    this.controlTime = function(cmd) {
      event.cancelBubble = true;
      if (!this.fObj) return;
      clearInterval(this.timer);
      var cmd = event.srcElement.innerText=="5"?true:false;
      var i = parseInt(this.fObj.value,10);
      var radix = parseInt(this.fObj.getAttribute('radix'),10)-1;
      if (i==radix&&cmd)
      {
        i = 0;
      }
      else if (i==0&&!cmd)
      {
        i = radix;
      }
      else
      {
        cmd?i++:i--;
      }
      this.fObj.value = this.formatTime(i);
      this.fObj.select();
      this.getDateTime();
    }

    this.setTime = function(obj) {
      obj.value = this.formatTime(obj.value);
    }

    this.setFocusObj = function(obj) {    
      eval(this.fName_Time+"_up").disabled = eval(this.fName_Time+"_down").disabled = false;
      this.fObj = obj;
    }
    
    //得到时间合成的字符串
    this.getTime = function() {
      var arrTime = new Array(2);
      for (var i=0;i<document.getElementsByName(this.fName_Time).length;i++) {
        arrTime[i] = document.getElementsByName(this.fName_Time)[i].value;
      }
      return arrTime.join(":");
    }
  //时间面板的构造  End

  //日期面板构造  Begin

    //日期初始化为当天日期
    this.init = function() {
      this.year = new Date().getFullYear();
      this.month = new Date().getMonth();
      this.date = new Date().getDate();
      document.getElementById(this.fName_Date+"_year").value = this.year;
      document.getElementById(this.fName_Date+"_month").selectedIndex = this.month;
      document.getElementById(this.fName_Date+"_date").value = this.date;
      if (this.date>new Date(this.year,this.month+1,0).getDate()) this.date = new Date(this.year,this.month+1,0).getDate();
      document.getElementById(this.fName_Date+"_dateTable").outerHTML = this.drawDate();
      this.getDateTime();
    }

    //构造日期面板
    this.datePanel = function() {
      var str = "";
      str += "<table border=\"0\" cellspacing=\"0\" cellpadding=\"0\" onselectstart=\"return false\">";
      str += "<tr>";
      str += "<td>";
      str += this.drawMonth();
      str += "</td>";
      str += "<td align=\"right\">";
      str += this.drawYear();
      str += "</td>";
      str += "</tr>";
      str += "<tr>";
      str += "<td colspan=\"2\">";
      str += "<div class=\"c_frameborder\">";
      str += "<table width=\"100%\" border=\"0\" cellspacing=\"0\" cellpadding=\"0\" class=\"c_dateHead\">";
      str += "<tr style=\"font-weight:bold\">";
      str += "<td><font color=\"red\">日</font></td><td>一</td><td>二</td><td>三</td><td>四</td><td>五</td><td><font color=\"red\">六</font></td>";
      str += "</tr>";
      str += "</table>";
      str += this.drawDate();
      str += "</div>";
      str += "</td>";
      str += "</tr>";
      str += "</table>";
      return str;
    }

    //private 构造年控件
    this.drawYear = function()
    {
      var str = "";
      str += "<table border=\"0\" cellspacing=\"0\" cellpadding=\"0\">";
      str += "<tr>";
      str += "<td>";
      str += "<input class=\"c_year\" maxlength=\"4\" value=\""+this.year+"\" name=\""+this.fName_Date+"\" id=\""+this.fName_Date+"_year\" onblur=\""+this.name+".redrawDate()\">";
      //DateField
      str += "<input type=\"hidden\" name=\""+this.fName_Date+"\" value=\""+this.date+"\" id=\""+this.fName_Date+"_date\">";
      str += "</td>";
      str += "<td>";
      str += "<table cellspacing=\"2\" cellpadding=\"0\" border=\"0\">";
      str += "<tr>";
      str += "<td><button class=\"c_arrow\" onfocus=\"this.blur()\" onclick=\"event.cancelBubble=true;document.getElementById('"+this.fName_Date+"_year').value++;"+this.name+".redrawDate()\">5</button></td>";
      str += "</tr>";
      str += "<tr>";
      str += "<td><button class=\"c_arrow\" onfocus=\"this.blur()\" onclick=\"event.cancelBubble=true;document.getElementById('"+this.fName_Date+"_year').value--;"+this.name+".redrawDate()\">6</button></td>";
      str += "</tr>";
      str += "</table>";
      str += "</td>";
      str += "</tr>";
      str += "</table>";
      return str;
    }

    //priavate 构造月控间
    this.drawMonth = function()
    {
      var aMonthName = ["一","二","三","四","五","六","七","八","九","十","十一","十二"];
      var str = "";
      str += "<select class=\"c_month\" name=\""+this.fName_Date+"\" id=\""+this.fName_Date+"_month\" onchange=\""+this.name+".redrawDate()\">";
      for (var i=0;i<aMonthName.length;i++) {
        str += "<option value=\""+(i+1)+"\" "+(i==this.month?"selected":"")+">"+aMonthName[i]+"月</option>";
      }
      str += "</select>";
      return str;
    }

    //private 构造日期控间
    this.drawDate = function()
    {
      var str = "";
      var sColor = "";
      var fDay = new Date(this.year,this.month,1).getDay();
      var fDate = 1-fDay;
      var lDay = new Date(this.year,this.month+1,0).getDay();
      var lDate = new Date(this.year,this.month+1,0).getDate();
      var lastDate = new Date(this.year,this.month,0).getDate();
      var nextDate = new Date(this.year,this.month+2,0).getDate();

      str += "<table class=\"cal_drawdate\" border=\"0\" cellspacing=\"0\" cellpadding=\"0\" id=\""+this.fName_Date+"_dateTable"+"\">";
      for (var i=1,j=fDate;i<7;i++)
      {
        str += "<tr>";
        for (var k=0;k<7;k++)
        {
          //双休日显示红色
          if (k == 0 || k == 6)
            sColor = "style=\"color:red\"";
          else
            sColor = "";

          //构造一行日期表格
          str += "<td style=\"cursor:hand\" onmouseover=\"this.style.background = 'white'\" onmouseout=\"this.style.background = '#E3EBF6'\" onclick=\"" + this.name + ".redrawDate(this.innerText,"+j+","+ lDate +")\" " + sColor + ">"
            + "<span " + (j==this.date?" class=\"selected\"" : "") + isDateColor(j) + ">" +(isDate(j++)) + "</span></td>";
        }
        str += "</tr>";
      }
      str += "</table>";
      return str;

      function isDateColor(n)
      {
        var sColor = 'style = \"wsidth:12px; height:12px; color:gray; \"';
        if (n>=1 && n<=lDate)
          sColor = '';
        return (sColor);
      }

      function isDate(n)
      {
        if (n - 1 < 0)
          n+=lastDate;
        else if (n - lDate> 0)
          n-=lDate;
        else n=n;
        return (n);

        //return (n>=1&&n<=lDate)?n:"";
      }
    }

    //public 重构日期面板
    this.redrawDate = function(d,x,ldate)
    {
      var oldYear = this.year;
      var oldMonth = this.month;
      var oldDate = this.date;

      this.year = document.getElementById(this.fName_Date+"_year").value;
      this.month = document.getElementById(this.fName_Date+"_month").value-1;
      this.date = d || this.date;

      //判断是上个月还是下个月。
      if (x -1 < 0) this.month = this.month-1;
      else if (x - ldate>0 ) this.month = this.month+1;
      
      //判断是否要进行年份的更改。
      if (this.month- 0< 0)
      {
        this.month = 11;
        this.year =this.year*1 -1;
      }
      else if (this.month -12 >= 0)
      {
        this.month = 0;
        this.year =this.year*1 +1;
      }

      //有条件的进行面板重构。
      if((x >0 && x <=ldate) || (x == undefined)){ 
        document.getElementById(this.fName_Date+"_year").value = this.year;
        document.getElementById(this.fName_Date+"_month").selectedIndex = this.month;
        document.getElementById(this.fName_Date+"_date").value = this.date;
        if (this.date>new Date(this.year,this.month+1,0).getDate()) this.date = new Date(this.year,this.month+1,0).getDate();
        document.getElementById(this.fName_Date+"_dateTable").outerHTML = this.drawDate();
        this.getDateTime();
      }
      else {
        this.getDateTime();

        this.year = oldYear;
        this.month = oldMonth;
        this.date = x;
        document.getElementById(this.fName_Date+"_dateTable").outerHTML = this.drawDate();
      }

    }

    //public 得到日期字符串
    this.getDate = function() {
      var s_month,s_date;
      s_month=this.month+1;
      s_date=this.date;
      s_month = ("0"+s_month);
      s_month=s_month.substr(s_month.length-2);
      s_date = ("0"+s_date);
      s_date=s_date.substr(s_date.length-2);
      var aValue = [this.year,s_month,s_date];
      return aValue.join(this.delimiter);
    }
  //日期面板构造  End

  //时间日期面板的整体构造 Begin
    this.toString = function() {
      var str = ""
      str += "<Style>";
      str += ".menu_iframe{position:absolute; visibility:inherit; top:0px; left:0px; width:170px; height:175px; z-index:-1; filter: Alpha(Opacity=0);} ";
      str += ".cal_table{ border:1px black solid;  background:#ffffff; font-size:11px; filter:progid:DXImageTransform.Microsoft.Shadow(Color=#333333,Direction=120,strength=5)} ";
      str += ".cal_table td{ border:1px #ffffff solid;FONT-FAMILY: Verdana,宋体; FONT-SIZE: 9pt; LINE-HEIGHT: 11pt;} ";
      str += ".cal_drawdate{ background:#E3EBF6;border-collapse:collapse; width:100%}";
      str += ".cal_drawdate td{ border:1px #ffffff solid; } ";
      str += ".cal_drawtime{ border:0px black solid;FONT-FAMILY: Tahoma,宋体;font-size:9pt;height:20} ";
      str += ".cal_drawdate td{ border:0px #ffffff solid; } ";
      str += ".m_fieldset { padding: 0,10,5,10; text-align: center; width: 150px; } ";
      str += ".m_legend { font-family: Tahoma,宋体; font-size: 9pt; padding-bottom: 5px; } ";
      str += ".m_frameborder { border-left: 1px inset #D4D0C8; border-top: 1px inset #D4D0C8; border-right: 1px inset #D4D0C8; border-bottom: 1px inset #D4D0C8; width: 30px; height: 16px; background-color: #FFFFFF; overflow: hidden; text-align: center; font-family: Tahoma,宋体; font-size: 9pt; v-align:top}";
      str += ".m_arrow { width: 16px; height: 8px; background:#cccccc; font-family: 'Webdings'; font-size: 9pt; line-height: 2px; padding-left: 2px; cursor: default; }";
      str += ".m_input { width: 12px; height: 15px; border: 0px solid black; font-size: 11px;; text-align: center; }";
      str += ".c_fieldset { padding: 0,10,5,10; text-align: center; width: 180px; }";
      str += ".c_legend { font-family: Tahoma,宋体; font-size: 11px; padding-bottom: 5px; }";
      str += ".c_frameborder { border-left: 1px #D4D0C8; border-top: 1px #D4D0C8; border-right: 1px #FFFFFF; border-bottom: 1px #FFFFFF; background-color: #FFFFFF; overflow: hidden; font-family: Tahoma,宋体; font-size: 10px; width:100%; height:112px; }";
      str += ".c_frameborder td { width: 23px; height: 16px; font-family: Tahoma,宋体; font-size: 11px; text-align: center; cursor: default; }";
      str += ".c_frameborder .selected { background-color:#0A246A; width:12px; height:12px; color:white; display:inline;; }";
      str += ".c_frameborder span { width:12px; height:12px; }";
      str += ".c_arrow { width: 16px; height: 8px; background:#cccccc; font-family: 'Webdings'; font-size: 9px; line-height: 2px; padding-left: 2px; cursor: default; }";
      str += ".c_year { font-family: 'Tahoma'; font-size: 11px; cursor: default; width:55px; height:20px; border:black solid 1px; }";
      str += ".c_month { width:75px; height:20px; font:11px 'Tahoma'; border:#99B2D3 solid 1px; }";
      str += ".c_dateHead { background-color:#99B2D3; color:#ffffff; border-collapse:collapse; }";
      str += ".c_dateHead td{ border:0px #ffffff solid; }";
      str += ".rightmenu{ float:left; /* 菜单总体水平位置 */ list-style:none; line-height:19px; /* 一级菜单高 */ background:#1371A0 ; /* 所有菜单移出色 */ font-weight: bold; padding:0px; margin:0px; border: 1px #000000 solid; }";
      str += ".rightmenu li{ float:left; /* 菜单总体水平位置 */ list-style:none; line-height:19px; /* 一级菜单高 */ background:#1371A0 ; /* 所有菜单移出色 */ font-weight: bold; color:#FFFFFF; padding:0px; margin:0px; border: 1px #FFFFFF solid; }";
      str += ".rightmenu li a{ float:left; /* 菜单总体水平位置 */ list-style:none; line-height:19px; /* 一级菜单高 */ background:#1371A0 ; /* 所有菜单移出色 */ font-weight: bold; color:#FFFFFF !important; padding:0px; margin:0px; border-right: 0px; display:inline;; width:80px; } ";
      str += ".rightmenu li a:hover{ float:left; list-style:none; line-height:19px; background:#B2CFDF ; font-weight: bold; color:#000000 !important; padding:0px; margin:0px; border-right: 0px; width:80px; text-decoration:none; } ";
      str += "</Style>";
      str += "<div id='div_dateTime_control_panel' onclick='event.cancelBubble=true' style='position:absolute;visibility:hidden;width:100px;height:100px;left=0px;top=500px;z-index:100;)'>";
      str += "<table class='cal_table' border='0'><tr><td>";
      str += this.datePanel();
      str += "</td></tr><tr><td valign='top' align='center'>";
      str += this.timePanel();
      str += "</td></tr></table><iframe src='javascript:false' class='menu_iframe' align=right></iframe></div>";
//      str += "</td></tr></table></div>";
      //str += "<script language='javascript' for=document event=onclick> " + this.name + ".hideCalendar()</SCRIPT>";
      str += "<script language='javascript'>document.body.onclick=function(){" + this.name + ".hideCalendar()}</SCRIPT>";
      return str;
    }

  

  //时间日期面板的整体构造 End

  //实际应用 Begin

    //隐藏日期控制面板
    this.hideCalendar = function() {
      //如果点击的仍然是本身控间，则不隐藏
      if (event.srcElement != null) {
        if (this.gdCtrl == event.srcElement){
          return false;
        }
      }
      document.all.div_dateTime_control_panel.style.visibility = "hidden";

      //清空
      this.gdCtrl = null;
      this.otherInfo = "";

    }

    //得到显示的具体位置
    this.fGetXY = function(aTag) {
      var oTmp = aTag;
      this.obj_X = 0;
      this.obj_Y = 0;
      do {    
        this.obj_X += oTmp.offsetLeft - oTmp.scrollLeft;
        this.obj_Y += oTmp.offsetTop - oTmp.scrollTop;
        oTmp = oTmp.offsetParent;
      } while(oTmp.tagName != "BODY");

    }

    this.getDateTime = function(){
      //仅显示日期
      if (this.dateFormat_ByOrder == '0') this.gdCtrl.value = this.getDate() + this.otherInfo; 
      //显示日期时间
      if (this.dateFormat_ByOrder == '1') this.gdCtrl.value = this.getDate() + ' ' + this.getTime(); 
      

      if (event.srcElement.tagName == 'SPAN' || event.srcElement.tagName == 'B' || event.srcElement.tagName == 'TD') {
        this.gdCtrl.focus();
        this.gdCtrl.blur();
        this.hideCalendar();

      }
    }


  //实际应用 End

  //显示日历面板的控制函数start
    this.show = function(popCtrlPoint, popCtrl, isShowTime) {
      var sDateFormat;

      //如果点击的仍然是本身控间，则不用再构造
      if (this.gdCtrl == popCtrl){
        return false;
      }

      this.gdCtrl = popCtrl;
      if (isShowTime == "1")
      {
         sDateFormat = 'yyyy' + this.delimiter + 'MM' + this.delimiter + 'dd HH:mm';
         document.all.td_Time_Cal_1.style.display = ''
         document.all.td_Time_Cal_2.style.display = ''
         this.dateFormat_ByOrder = '1';
      }
      else {
         sDateFormat = 'yyyy' + this.delimiter + 'MM' + this.delimiter + 'dd';
         document.all.td_Time_Cal_1.style.display = 'none';
         document.all.td_Time_Cal_2.style.display = 'none';
         this.dateFormat_ByOrder = '0';

         //如果有其他默认信息
         try {
           if (isShowTime != "" && isShowTime != "0" && isShowTime != null && isShowTime != "undefined") {
             this.otherInfo = " " + isShowTime;
           }
           else this.otherInfo = "";
         }
         catch (e) {
           this.otherInfo = "";
         }

      }

      event.cancelBubble=true;
        this.fGetXY(popCtrlPoint);
        var gdValue = this.gdCtrl.value;
        var i_year,i_month,i_day,i_hour,i_minute;
        if(this.gdCtrl.value != "" && validateDate1(this.gdCtrl.value,sDateFormat)){
            i_year=gdValue.substr(0,4);                  
            if(gdValue.substr(5,1)=="0"){
                i_month=parseInt(gdValue.substr(6,1));
            }else{
                i_month=parseInt(gdValue.substr(5,2));
            }
            if(gdValue.substr(8,1)=="0"){
                i_day=parseInt(gdValue.substr(9,1));
            }else{
                i_day=parseInt(gdValue.substr(8,2));
            }
            i_hour1=gdValue.substr(11,2);
            i_minute=gdValue.substr(14,2);
            document.getElementById(this.fName_Date+"_year").value = i_year;
            document.getElementById(this.fName_Date+"_month").value= i_month;
            this.date=i_day;
            document.getElementsByName(this.fName_Time)[0].value=i_hour1;
            document.getElementsByName(this.fName_Time)[1].value=i_minute;
            this.redrawDate();
        }
        with (div_dateTime_control_panel.style) {
          left = this.obj_X;
          top  = this.obj_Y + popCtrl.offsetHeight+1;
          width = div_dateTime_control_panel.offsetWidth;
          height = div_dateTime_control_panel.offsetHeight;
          visibility = 'visible';
        }

      //以下这句屏蔽。如果一直让面板获得焦点，那么input框的值则不能自由修改。
      //document.all.div_dateTime_control_panel.focus();

      function validateDate1(date,format){
        var time=date;
        if(time=="") return;
        var reg=format;
        var reg=reg.replace(/yyyy/,"[0-9]{4}");
        var reg=reg.replace(/yy/,"[0-9]{2}");
        var reg=reg.replace(/MM/,"((0[1-9])|1[0-2])");
        var reg=reg.replace(/M/,"(([1-9])|1[0-2])");
        var reg=reg.replace(/dd/,"((0[1-9])|([1-2][0-9])|30|31)");
        var reg=reg.replace(/d/,"([1-9]|[1-2][0-9]|30|31))");
        var reg=reg.replace(/HH/,"(([0-1][0-9])|20|21|22|23)");
        var reg=reg.replace(/H/,"([0-9]|1[0-9]|20|21|22|23)");
        var reg=reg.replace(/mm/,"([0-5][0-9])");
        var reg=reg.replace(/m/,"([0-9]|([1-5][0-9]))");
        var reg=reg.replace(/ss/,"([0-5][0-9])");
        var reg=reg.replace(/s/,"([0-9]|([1-5][0-9]))");
        reg=new RegExp("^"+reg+"$");
        if(reg.test(time)==false){//验证格式是否合法
          return false;
        }
        return true;
      }

    }
  //显示日历面板的控制函数end

  document.write(atCalendar);

}

//创建整体面板
var calendar = new Calendar('calendar', 'fCalendar');

function showCal(popCtrlPoint, popCtrl, isShowTime) {
  calendar.show(popCtrlPoint, popCtrl, isShowTime);
}

function GetDate(popCtrlPoint, popCtrl, isShowTime) {
  calendar.show(popCtrlPoint, popCtrl, isShowTime);
}
function showCalender(popCtrlPoint, popCtrl, isShowTime) {
  calendar.show(popCtrlPoint, popCtrl, isShowTime);
}

