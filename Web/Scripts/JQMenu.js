var JsFirstID = true;
var JsPreId = '';
var JsPreLevel = '';
var FirstDo = true;

//函数:JQMenuShow
//功能:切换菜单
function JQMenuShow(JsID){
  //所有顶层节点 不显示
  $("ul[JsLevel=0]").each(function(){
    $(this).css("display", "none");
  });
  
  //显示当前节点
  $("ul[JsID="+JsID+"]").slideDown(300);
  //左边TD变化
  $("td[JsLevel=0]").each(function(){
    if ($(this).attr("JsID") == JsID){
      $(this).removeClass("JQMenu_Td2");
      $(this).addClass("JQMenu_Td1");
    }
    else{
      $(this).removeClass("JQMenu_Td1");
      $(this).addClass("JQMenu_Td2");
    }
  });
  //左侧菜单字体变色
  $("a[JsLevel=0]").each(function(){
    if ($(this).attr("JsID") == JsID){
      $(this).removeClass("JQMenuL0_AC");
      $(this).addClass("JQMenuL1_AC");
    }
    else{
      $(this).removeClass("JQMenuL1_AC");
      $(this).addClass("JQMenuL0_AC");
    }
  });
}
//函数:JQFontDefault
//功能:选中的菜单的图标还原
//结果:显示或者隐藏
function JQFontDefault(JsID,JsLevel){
  var JqFontObj = $("font[JsID="+JsPreId+"]");
  if (JqFontObj.attr("JsChilds") == 0 && parseInt(JqFontObj.attr("Jslevel"),10) > 1){
    JqFontObj.removeClass("JQMenu_FC2");
    JqFontObj.addClass("JQMenu_FC1");
  }
  
  JsPreId = JsID;
  JsPreLevel = JsLevel;
}

//函数:JQMenuToggle
//功能:点击图标时，显示或者隐藏下级列表
//参数1:JsLayerCode
//结果:显示或者隐藏
function JQMenuToggle(JsID){
  var JsLevel = $("Li[JsID="+JsID+"]").attr("JsLevel");
  //收起其它菜单，并展开当前菜单
  $("Li[JsLevel="+JsLevel+"]>ul").each(function(){
    if ($(this).attr("JsID") == JsID){
      var JqObj = $("ul[JsID="+JsID+"]");
      JqObj.slideToggle(300);
    }
    else{
      $(this).css("display", "none");
    }
  });
  
  //选中的菜单的图标还原
  JQFontDefault(JsID,JsLevel);
}
//函数:JQMenuFont
//功能:菜单图标
function JQMenuFont(JsID){
  var JsLevel = $("Li[JsID="+JsID+"]").attr("JsLevel");
  
  //选中的菜单的图标还原
  JQFontDefault(JsID,JsLevel);

  //当前选中菜单图标变篮
  var JqFontObj = $("font[JsID="+JsID+"]");
  if (parseInt(JqFontObj.attr("Jslevel"),10) > 1){
    JqFontObj.removeClass("JQMenu_FC1");
    JqFontObj.addClass("JQMenu_FC2");
  }
}

//函数:JQMenuList
//功能:加载列表
//参数1:JsID 当前节点ID
//参数2:JsName 当前节点名称
//参数3:JsParentID 父节点ID
//参数4:JsChild 下级节点个数
//参数5:JsLevel 当前节点层级
//参数6:JsLink 当前节点链接
//参数7:JsTarget 当前节点链接打开方式
//参数8:JsLine 当前节点(0,1)
//结果:加粗或不加粗
function JQMenuList(JsID,JsName,JsParentID,JsChilds,JsLevel,JsLink,JsTarget,JsLine) {
  var JqObj,JqSubObj,JqDivObj,JsA,JsPL = 0,JsTdCss = '',JsDisplay = '',JsIcon1,JsIcon2,JsLiCss='',JsFontCss='',JsACss = '';
  
  //第一次进来，判断是否存在0层节点
  if (FirstDo){
    if (JsLevel != '0'){
      JQMenuList('-1','菜单','','1','0','','','0');
    }
    FirstDo = false;
  }
  //如果1层节点无父节点，则父节点为 -1
  if (JsLevel == '1' && JsParentID == ''){
    JsParentID = '-1';
  }

  //0层节点
  if (JsParentID == ''){
    //判断是否第一个节点
    if (JsFirstID){
      JsFirstID = false;
      JsTdCss = 'JQMenu_Td1';
      JsDisplay = '';
      JsACss = "JQMenuL1_AC";
    }
    else{
      JsTdCss = 'JQMenu_Td2';
      JsDisplay = 'none';
      JsACss = "JQMenuL0_AC";
    }

    //插入左侧0层节点
    JqObj = $("table#tb_Left>tbody");
    JqDivObj = $('<tr valign="middle"><td JsID="'+JsID+'" JsLevel="'+JsLevel+'" Class="'+JsTdCss+'" onclick="JQMenuShow(\''+JsID+'\')"><a JsID="'+JsID+'" JsLevel="'+JsLevel+'" href="javascript:void(0);" Class="JQMenu_A '+JsACss+'">'+JsName+'</a></td></tr>');
    if (JsID != '-1'){
      JqObj.append(JqDivObj);
    }
    else 
    {//yh 如果是ec客户，没有3个标签，则隐藏最左侧的窄列
      $("td#td_Menu_show").css("display", "none");
    }

    //获取右侧0层节点
    JqObj = $("td#td_Menu");
    JqSubObj = $('<ul class="JQMenu" JsID="'+JsID+'" JsLevel="'+JsLevel+'" style="display:'+JsDisplay+'"></ul>');
  }
  //1-n层节点
  else{
    //取出父节点
    JqObj = $("ul[JsID="+JsParentID+"]");

    //如是为线
    if (JsLine == '1'){
      JqSubObj = $('<li style="border-top:1px gray solid;"><ul class="JQMenu" style="display:none"></ul></li>');
    }
    //正常节点
    else{
      //1层节点的样式
      if (JsLevel == 1){
        JsLiCss = "JQMenuL1_BG1";
        JsACss = "JQMenuL1_AC";
        JsFontCss = "JQMenu_FC1";
      }
      //2-n层节点的样式
      else{
        JsLiCss = "JQMenuL2_BG1";
        JsACss = "JQMenuL2_AC";
        if (JsChilds != '0'){
          JsFontCss = "JQMenu_FC2";
        }
        else{
          JsFontCss = "JQMenu_FC1";
        }
      }

      //计算每层节点的缩进
      JsPL = 8 * JsLevel - 8;
      var jsBrowser = navigator.userAgent.toLowerCase();
      if (jsBrowser.indexOf('msie') >=0 ||jsBrowser.indexOf('trident') >=0 || jsBrowser.indexOf('webkit') >= 0){
        JsIcon1 = '<font JsID="'+JsID+'" JsLevel="'+JsLevel+'" JsChilds="'+JsChilds+'" Class="IconWeb '+JsFontCss+'">&#54;</font>';
        JsIcon2 = '<font JsID="'+JsID+'" JsLevel="'+JsLevel+'" JsChilds="'+JsChilds+'" Class="IconWeb '+JsFontCss+'">&#52;</font>';
      }
      else{
        JsIcon1 = '<font JsID="'+JsID+'" JsLevel="'+JsLevel+'" JsChilds="'+JsChilds+'" class="'+JsFontCss+'"><b>></b></font>';
        JsIcon2 = '<font JsID="'+JsID+'" JsLevel="'+JsLevel+'" JsChilds="'+JsChilds+'" class="'+JsFontCss+'">></font>';
      }
      //当前节点有下层节点
      if (JsChilds != '0'){
        JsA = '<a JQ="'+JsID+'" JsLevel="'+JsLevel+'" href="javascript:void(0);" class="'+JsACss+'" style="padding-left:'+JsPL+';" ><font JQ="'+JsID+'" class="font_1"></font>'+JsIcon1+'&nbsp;'+JsName+'</a>';
      }
      //当前节点没有下层节点
      else{
        JsA = '<a JQ="'+JsID+'" JsLevel="'+JsLevel+'" JsChilds="'+JsChilds+'" href="'+JsLink+'" target="'+JsTarget+'" class="'+JsACss+'" style="padding-left:'+JsPL+';"><font JQ="'+JsID+'" class="font_1"></font>'+JsIcon2+'&nbsp;'+JsName+'</a>';
      }
      JqSubObj = $('<li JsID="'+JsID+'" JsLevel="'+JsLevel+'" JsChilds="'+JsChilds+'" style="white-space:nowrap;" class="'+JsLiCss+'">'
        +JsA
        +'<ul class="JQMenu" style="display:none" JsID="'+JsID+'" JsParentID='+JsParentID+' JsLevel="'+JsLevel+'"></ul>'
      +'</li>');
    }
  }

  //插入节点
  JqObj.append(JqSubObj);
}

$(function(){
  //链接的鼠标特效
  $("a[JQ]").hover(function(){
    $("a[JQ]").removeClass("font_1");
    $(this).addClass("font_1");
    var JsID = $(this).attr("JQ");
    var JsLevel = $(this).attr("JsLevel");
    var JsChilds = $(this).attr("JsChilds");
    var $li = $("li[JsID="+JsID+"]");
    if (JsLevel == 1){
      //所有一级菜单还原颜色
      $("li[JsLevel=1]").each(function(){
        $(this).removeClass("JQMenuL1_BG2");
        $(this).addClass("JQMenuL1_BG1");
      });
      //当前的一级菜单显示为黑色
      $li.removeClass("JQMenuL1_BG1");
      $li.addClass("JQMenuL1_BG2");
    }
    else{
      //所有非一级菜单还原颜色
      $("li[JsLevel!=1]").each(function(){
        $(this).removeClass("JQMenuL2_BG2");
        $(this).addClass("JQMenuL2_BG1");
      });
      //当前的非一级菜单显示为灰色
      $li.removeClass("JQMenuL2_BG1");
      $li.addClass("JQMenuL2_BG2");
    }
  });
  //链接的点击事件
  $("a[JQ]").click(function(){
    var JsID = $(this).attr("JQ");
    var JsLevel = $(this).attr("JsLevel");
    var JsChilds = $(this).attr("JsChilds");
    if (JsChilds != 0){
      JQMenuToggle(JsID);
    }
    if (JsLevel != '1'){
      JQMenuFont(JsID);
    }
  });
  
  /*//链接的移动事件
  $("a[JQ]").mouseenter(function(){
    var JsID = $(this).attr("JQ");
    var JsLevel = $(this).attr("JsLevel");
    var JsChilds = $(this).attr("JsChilds");
    if (JsChilds != 0){
      JQMenuToggle(JsID);
    }
  });*/
});