//鼠标位置变量
var iMouseX_For_DataInterface = 0;
var iMouseY_For_DataInterface = 0;
var clickleft = 0;
var clicktop = 0;
var subWindowClickLeft = 0;
var subWindowClickTop = 0;


function DataInterface()
{
	var DI_Obj;
	var DI_ShowTargetObj;

	//找到是哪个form的内容
	if (DataInterface.arguments[0] == null)
		DI_Obj = window.document.all;
	else
		DI_Obj = DataInterface.arguments[0];

	//指定显示在一个目标位置
	if (DataInterface.arguments[1] != null) {
		DI_ShowTargetObj = DataInterface.arguments[1];
	}

	//DivDataInterface显示的位置
	var iLeft = 0;
	var iTop = 0;
	if (DI_ShowTargetObj == null) {
		iLeft = iMouseX_For_DataInterface + document.body.scrollLeft;
		iTop  = iMouseY_For_DataInterface + document.body.scrollTop;
	}
	else {
		var oTemp = DI_ShowTargetObj;
		do { 
			iLeft += oTemp.offsetLeft - oTemp.scrollLeft;
			iTop  += oTemp.offsetTop  - oTemp.scrollTop;
			oTemp = oTemp.offsetParent;
		} while (oTemp.tagName != "BODY");

		iTop += DI_ShowTargetObj.offsetHeight + 1;
	}
	//如果超出屏幕宽度
	if (iLeft + 450 > document.body.scrollWidth) {iLeft -= 450;}
	if (iLeft < 0) iLeft = 0;
	//如果超出屏幕高度
	if (iTop + 400 > document.body.scrollHeight) {
		iTop -= 400;
		if (DI_ShowTargetObj != null) {iTop -= DI_ShowTargetObj.offsetHeight + 3};
	}
	if (iTop < 0) iTop = 0;

	
	DivDataInterface.style.width = '450';
	DivDataInterface.style.height = '550';
	DivDataInterface.style.left = iLeft;
	DivDataInterface.style.top = iTop;
	DivDataInterface.style.display = '';

	DivDataInterface2.style.left = DivDataInterface.style.left;
	DivDataInterface2.style.top = DivDataInterface.style.top;
	
	if (DI_Obj.DataInterface_FieldTo != null) 
		frmDataInterface.Own_DataInterface_FieldTo.value = DI_Obj.DataInterface_FieldTo.value;
	if (DI_Obj.DataInterface_FieldBy != null) 
		frmDataInterface.Own_DataInterface_FieldBy.value = DI_Obj.DataInterface_FieldBy.value;
	if (DI_Obj.DataInterface_CallBckFunc != null) 
		frmDataInterface.Own_DataInterface_CallBckFunc.value = DI_Obj.DataInterface_CallBckFunc.value;
	if (DI_Obj.DataInterface_Close != null) 
		frmDataInterface.Own_DataInterface_Close.value = DI_Obj.DataInterface_Close.value;

	if (DI_Obj.DataInterface_Title != null) 
		frmDataInterface.Own_DataInterface_Title.value = DI_Obj.DataInterface_Title.value;
	if (DI_Obj.DataInterface_Sql != null) 
		frmDataInterface.Own_DataInterface_Sql.value = DI_Obj.DataInterface_Sql.value;
	if (DI_Obj.DataInterface_CountSql != null) 
		frmDataInterface.Own_DataInterface_CountSql.value = DI_Obj.DataInterface_CountSql.value;
	if (DI_Obj.DataInterface_OrderSql != null) 
		frmDataInterface.Own_DataInterface_OrderSql.value = DI_Obj.DataInterface_OrderSql.value;
	if (DI_Obj.DataInterface_UsrGid != null) 
		frmDataInterface.Own_DataInterface_UsrGid.value = DI_Obj.DataInterface_UsrGid.value;

	if (DI_Obj.DataInterface_PerPageNum != null) 
		frmDataInterface.Own_DataInterface_PerPageNum.value = DI_Obj.DataInterface_PerPageNum.value;
	if (DI_Obj.DataInterface_TR_Click != null) 
		frmDataInterface.Own_DataInterface_TR_Click.value = DI_Obj.DataInterface_TR_Click.value;

	if (DI_Obj.DataInterface_Cols != null)
	{
		if (DI_Obj.DataInterface_Cols.length == null)
		{
	    	frmDataInterface.Own_DataInterface_Cols.value = DI_Obj.DataInterface_Cols.value;
		}
		else
		{
    		for (i= 0;i < DI_Obj.DataInterface_Cols.length;i++)
	    		frmDataInterface.Own_DataInterface_Cols.value = frmDataInterface.Own_DataInterface_Cols.value + '|' + DI_Obj.DataInterface_Cols[i].value;
		}
	}
	if (DI_Obj.DataInterface_Search != null)
	{
		if (DI_Obj.DataInterface_Search.length == null)
		{
	    	frmDataInterface.Own_DataInterface_Search.value = DI_Obj.DataInterface_Search.value;
		}
		else
		{
			for (i= 0;i < DI_Obj.DataInterface_Search.length;i++)
				frmDataInterface.Own_DataInterface_Search.value = frmDataInterface.Own_DataInterface_Search.value + '|' + DI_Obj.DataInterface_Search[i].value;
		}
	}

	if (DI_Obj.DataInterface_UsrGid != null) 
		frmDataInterface.Own_DataInterface_Search_Sql.value = DI_Obj.DataInterface_Search_Sql.value;
	if (DI_Obj.DataInterface_UsrGid != null) 
		frmDataInterface.Own_DataInterface_Search_Cols.value = DI_Obj.DataInterface_Search_Cols.value;

	frmDataInterface.action = DI_Obj.DataInterface_AppName.value + "/DataInterface"
		+ '?'
		+ 'Own_DataInterface_FieldTo=' + frmDataInterface.Own_DataInterface_FieldTo.value + '&'
		+ 'Own_DataInterface_FieldBy=' + frmDataInterface.Own_DataInterface_FieldBy.value + '&'
		+ 'Own_DataInterface_CallBckFunc=' + frmDataInterface.Own_DataInterface_CallBckFunc.value + '&'
		+ 'Own_DataInterface_Close=' + frmDataInterface.Own_DataInterface_Close.value + '&'
		+ 'UsrGid=' + frmDataInterface.Own_DataInterface_UsrGid.value;

	frmDataInterface.target = "frameDataInterface";
	frmDataInterface.submit();

	frmDataInterface.Own_DataInterface_FieldTo.value = '';
	frmDataInterface.Own_DataInterface_FieldBy.value = '';
	frmDataInterface.Own_DataInterface_CallBckFunc.value = '';
	frmDataInterface.Own_DataInterface_Close.value = '';

	frmDataInterface.Own_DataInterface_Title.value = '';
	frmDataInterface.Own_DataInterface_Sql.value = '';
	frmDataInterface.Own_DataInterface_CountSql.value = '';
	frmDataInterface.Own_DataInterface_OrderSql.value = '';
	frmDataInterface.Own_DataInterface_UsrGid.value = '';
	frmDataInterface.Own_DataInterface_Cols.value = '';
	frmDataInterface.Own_DataInterface_Search.value = '';
	frmDataInterface.Own_DataInterface_Search_Sql.value = '';
	frmDataInterface.Own_DataInterface_Search_Cols.value = '';
}

drag = 0;
move = 0;
resize = 0;

window.document.onmousemove = mouseMove;
//window.document.onmousedown = mouseDown;
window.document.onmouseup = mouseUp;
//window.document.ondragstart = mouseStop;

function mouseDown() 
{
	if (event.srcElement.name=='btndisplaynone')
	{
		DivDataInterface.style.display='none';
		DivDataInterface2.style.display='none';
		return false;
	}
	if (drag) 
	{
		clickleft = window.event.x - parseInt(dragObj.style.left)
		clicktop = window.event.y - parseInt(dragObj.style.top)
		dragObj.style.zIndex += 1
		move = 1
	}
}

function mouseStop() 
{
	window.event.returnValue = false
}

function mouseMove() 
{
  //记录鼠标位置
  if (!move)
  {
    iMouseX_For_DataInterface = window.event.x;
    iMouseY_For_DataInterface = window.event.y;
  }
  
	if (move) 
	{
		dragObj.style.left = window.event.x - subWindowClickLeft + window.screenLeft;
		dragObj.style.top = window.event.y - subWindowClickTop + window.screenTop;
	}
}

function mouseUp() 
{
	drag = 0;
	move = 0;
	DivDataInterface2.style.display = 'none';
	DivDataInterface.style.left = DivDataInterface2.style.left;
	DivDataInterface.style.top = DivDataInterface2.style.top;
}

document.write('<LABEL id="DivDataInterface2" style="position:absolute;display:none;left=400;top=45;width:450;height:550;"'
	+ 'onmouseout="drag=0"  onmouseover="this.style.cursor=\'move\'">'
	+ '<table width=100% height=100% style="border:5 solid black;filter:alpha(opacity=30)"><tr><td></table>'
	+ '</LABEL>');
document.write('<LABEL id="DivDataInterface" style="position:absolute;display:none;left=400;top=45;width:450;height:400">'
	+ '<table cellspacing=0 cellpadding=0 width=100% height=100%>'
	+ '<tr><td><iframe name="frameDataInterface" frameBorder=0 width=100% height=100% Scrolling=no></iframe></td></tr>'
	+ '</table>'
	+ '</LABEL>');

document.write('<form name="frmDataInterface" style="display:none" method="post" target="frameDataInterface">'
	+ '<input type="hidden" value="" name="Own_DataInterface_FieldTo">'
	+ '<input type="hidden" value="" name="Own_DataInterface_FieldBy">'
	+ '<input type="hidden" value="" name="Own_DataInterface_CallBckFunc">'
	+ '<input type="hidden" value="" name="Own_DataInterface_Close">'
	+ '<input type="hidden" value="" name="Own_DataInterface_Title">'
	+ '<input type="hidden" value="" name="Own_DataInterface_Sql">'
	+ '<input type="hidden" value="" name="Own_DataInterface_CountSql">'
	+ '<input type="hidden" value="" name="Own_DataInterface_OrderSql">'
	+ '<input type="hidden" value="" name="Own_DataInterface_UsrGid">'
	+ '<input type="hidden" value="" name="Own_DataInterface_Cols">'
	+ '<input type="hidden" value="" name="Own_DataInterface_Search">'
	+ '<input type="hidden" value="" name="Own_DataInterface_Search_Sql">'
	+ '<input type="hidden" value="" name="Own_DataInterface_Search_Cols">'
	+ '<input type="hidden" value="10" name="Own_DataInterface_PerPageNum">'
	+ '<input type="hidden" value="onclick" name="Own_DataInterface_TR_Click">'
	+ '</form>');