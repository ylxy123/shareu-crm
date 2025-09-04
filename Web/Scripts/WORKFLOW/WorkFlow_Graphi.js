//--画线
function drawLine()
{
  var source;
  var object;
  var sourceObj;
  var objectObj;
  var x0,y0,x1,y1;
  var p0,p1;
  var slines;
  var xObj,xSou,xHi,xWd,sTitle;
  var x0_1 ,y0_1,x1_1, y1_1,UpOrDown,xUp,xDown,xBasic;
  var MaxUp,MaxDown;
  var a = document.getElementsByTagName('polyline');
  
  xUp = 25;
  xDown = 20;
  xBasic =25;
  MaxUp = 55;
  MaxDown = 55;
  sTitle='';
  for (var i = 0; i < a.length; i++)
  {
     source = a[i].getAttribute('source');
     object = a[i].getAttribute('object');
     if ((source != null) && (object != null))
     {
        sourceObj = document.getElementById(source);
        objectObj = document.getElementById(object);

        if ((sourceObj == null) || (objectObj == null)) continue;

        if (sourceObj.style.pixelLeft > objectObj.style.pixelLeft)
        {
           if ((sourceObj.style.pixelLeft - objectObj.style.pixelLeft) <= objectObj.style.pixelWidth)
           {
	  x0 = sourceObj.style.pixelLeft + sourceObj.style.pixelWidth / 2;
	  x1 = objectObj.style.pixelLeft + objectObj.style.pixelWidth / 2;
               if (sourceObj.style.pixelTop >  objectObj.style.pixelTop)
               {
  	  		y0 = sourceObj.style.pixelTop;
  	  		y1 = objectObj.style.pixelTop  + objectObj.style.pixelHeight;
               }
               else
               {
  	  		y0 = sourceObj.style.pixelTop + sourceObj.style.pixelHeight;
  	  		y1 = objectObj.style.pixelTop;
  	  }
           }
           else
           {
               x0 = sourceObj.style.pixelLeft;
               x1 = objectObj.style.pixelLeft + objectObj.style.pixelWidth;
  	  y0 = sourceObj.style.pixelTop + sourceObj.style.pixelHeight / 2;
  	  y1 = objectObj.style.pixelTop + objectObj.style.pixelHeight / 2;
           }
        }
        else
        {
           if ((objectObj.style.pixelLeft - sourceObj.style.pixelLeft) <= objectObj.style.pixelWidth)
           {
	  x0 = sourceObj.style.pixelLeft + sourceObj.style.pixelWidth / 2;
	  x1 = objectObj.style.pixelLeft + objectObj.style.pixelWidth / 2;
               if (sourceObj.style.pixelTop >  objectObj.style.pixelTop)
               {
  	  		y0 = sourceObj.style.pixelTop;
  	  		y1 = objectObj.style.pixelTop  + objectObj.style.pixelHeight;
               }
               else
               {
  	  		y0 = sourceObj.style.pixelTop + sourceObj.style.pixelHeight;
  	  		y1 = objectObj.style.pixelTop;
  	  }
           }
           else
           {
		x0 = sourceObj.style.pixelLeft + sourceObj.style.pixelWidth;
		x1 = objectObj.style.pixelLeft;
		y0 = sourceObj.style.pixelTop + sourceObj.style.pixelHeight / 2;
		y1 = objectObj.style.pixelTop + objectObj.style.pixelHeight / 2;
             }
        }
     //下边这块是我加上的
     if ((Math.abs(sourceObj.style.pixelLeft- objectObj.style.pixelLeft) >200) && (sourceObj.style.pixelTop - objectObj.style.pixelTop == 0))
     {
          xWd=20;
          if (sourceObj.style.pixelTop<150 )//最好指定参数
          {
            UpOrDown=1;
            xHi=xUp+10;
            xUp=xUp+10;
            //当达到最大行数时往里边写---上边，下边不变
            if (xUp>MaxUp)
            {
              xHi=xUp-MaxUp+xBasic;
              UpOrDown=-1;
            }
          }//上行的画线参数
          else
          {
            xHi=xDown+10;
            xDown=xDown+10;
            UpOrDown=-1;
          }//下行画线参数
          x0_1=x0+xWd;
          y0_1=y0-xHi*UpOrDown;
          x1_1=x1-xWd;
          y1_1=y1-xHi*UpOrDown;
          a[i].points.value = String(x0) + ',' + String(y0) + ' ' + String(x0_1) + ',' + String(y0_1) + ' '  + String(x1_1) + ',' + String(y1_1) + ' '+ String(x1) + ',' + String(y1)+'';
     }
     else
        a[i].points.value = String(x0) + ',' + String(y0) + ' ' + String(x1) + ',' + String(y1)+'';
        a[i].style.pixelLeft = x0 + 'px';
        a[i].style.pixelTop = y0 + 'px';
		a[i].style.fontSize=2; 
        //以下是进行标题替换(对于双向箭头)
        sourceObj.TargetTasks = sourceObj.TargetTasks+','+a[i].object;
        if (objectObj.TargetTasks.search(a[i].source)!=-1)
        {
          for (var j = 0; j < a.length; j++)
          {
            if (a[j].source== a[i].object && a[j].object== a[i].source)
            {
              sTitle = a[j].title;
              break;
            }
          }
		   
         a[i].title=objectObj.flowTitle +'→'+sourceObj.flowTitle +':'+ sTitle + '<br>' + sourceObj.flowTitle +'→'+ objectObj.flowTitle + ':'+ a[i].title;
         ReplaceBR(a[i]);
		
          
        }

        //条件
        strIF = a[i].getAttribute('title');
        if ((strIF != null) && (strIF != ''))
        {
	var id = 'if_' + source + '_' + object;
	var obj = document.getElementById(id);

	var left = (x0 + (x1 - x0) / 2 - 30);
	var top = (y0 + (y1 - y0) / 2 - 15);

	if (obj != null)
	{
		obj.style.pixelLeft = left + 'px';
		obj.style.pixelTop = top + 'px';

		obj.style.left = left + 'px';
		obj.style.top = top + 'px';

		obj.style.display = '';
	}
        }

        a[i].style.display = '';
     }
  }

}

//这里就三个函数关键函数drawLine
function document.onreadystatechange()
{
   if (document.readyState=='complete')
	{
      drawLine();
      SetSel();
    }
}

//-- 选择步骤 --
function SetSel()
{
   var flowType = '';
   var flowID = 0;
   var passCount = 0;
   var flowColor = '';
   var strStart="#F4A8BD";
   var strEnd="#F4A8BD";
   var strOut="#EEEEEE";
   var strSelect ="#6699FF";
   var strBeing ="#FFFF99";

   var vml = document.getElementsByTagName('roundrect');
   for (var i = 0; i < vml.length; i++)
   {
      flowType = vml[i].getAttribute('flowType');
      if (flowType == 'start')
      {
         flowColor = strStart;
      }
      else if (flowType == 'end')
      {
         flowColor = strEnd;
      }
	  else if (flowType == 'being')
      {
         flowColor = strBeing;
      }
      else
      {
         flowColor = strOut;
      }
      vml[i].fillcolor = flowColor;
   }

   var objRect = event.srcElement;
   if (objRect==null)  return ;

   if(event.srcElement.tagName.toLowerCase() == 'textbox')
      objRect = event.srcElement.parentElement;
   try { if (objRect.tagName == 'roundrect') objRect.fillcolor = strSelect; } catch(e){}

}