function FilDefaultDate(objName, DateNumber)
{
  var d, s = "";
	var Cnt;

	Cnt = DateNumber;
	if (Cnt == '') 
	  Cnt = 0;

	if (document.forms[0].elements(objName).value == '') 
	{
		d = new Date();
		d.setDate(d.getDate() + Cnt);
		s += d.getYear()+ ".";
		s += (d.getMonth() + 1) + ".";
		//s += (d.getMonth()) + ".";
		s += d.getDate() ;
		document.forms[0].elements(objName).value = s;
	}
}

function Sum() 
{
	var Qty, Qty2, Total, Total2, Total3;
	var coll, coll2, coll3;
	var sTagName;
	var LineCount;
	var SrcForm;
	var HaveTotal, HaveTotal2;
	var sID;
	var obj;

	//合计
	Qty=0;
	Qty2 = 0;
	Total = 0;
	Total2 = 0;
	Total3 = -1;
	HaveTotal = 0;
	HaveTotal2 = 0;
	SrcForm = document.forms[0];
		
	coll = SrcForm.elements('txtGdQty');
	coll2 = SrcForm.elements('txtGdQty2');
	coll3 = SrcForm.elements('txtSingleTotal');

	if (coll.length == null) 
	{
	  coll = SrcForm.txtGdQty;
		coll = new Array(coll);
	}
	if (coll2 != null) 
	{
		if (coll2.length == null)
		{
			coll2 = SrcForm.txtGdQty2;
			coll2 = new Array(coll2);
		}	  
	}
	if (coll3 != null) 
	{
		if (coll3.length == null)
		{
			coll3 = SrcForm.txtSingleTotal;
			coll3 = new Array(coll3);
		}	  
	}
	if (coll == null) 
	  return 0;

	for (i=0; i < coll.length; i++)
	{
		obj = coll[i];
		sTagName = obj.name;
		if ((obj.value != "") && (!isNaN(obj.value)))
		{
			Qty += parseInt(obj.value);
			sID = sTagName.substr(sTagName.indexOf('_') + 1);
			if (SrcForm.elements("hdGdPrice_" + sID) != null) 
			{
				if (SrcForm.elements("hdGdPrice_" + sID).value != '') 
				{
					HaveTotal++;
					Total2 = '';
					Total2 = parseInt(obj.value) * parseInt(SrcForm.elements("hdGdPrice_" + sID).value * 100);
					Total2 = Math.round(Total2) / 100;
					Total += parseInt(obj.value) * parseInt(SrcForm.elements("hdGdPrice_" + sID).value * 100);
					if (document.all.item("Show_SingleTotal_" + sID) != null) 
						document.all.item("Show_SingleTotal_" + sID).innerText = Total2;
				}
			}
		}
	}
	
	if (coll3 != null) 
	{
		if (coll3.length > 0) 
		{
			Total3 = 0;
			for (i=0; i < coll3.length; i++)
			{
				obj = coll3[i];
				Total3 += parseFloat(obj.value) * 100;
			}
		}
	}
	if (document.all.item("Show_SumQty") != null)
		Show_SumQty.innerText = Qty;
	if ((HaveTotal > 0) && (document.all.item("Show_SumTotal") != null))
		Show_SumTotal.innerText = Math.round(Total) / 100;
	if ((Total3 >= 0) && (document.all.item("Show_SumTotal") != null))
	  Show_SumTotal.innerText = Math.round(Total3) / 100;

	Total = 0;
	Total2 = 0;
	if (coll2 != null) 
	{
			for (i=0; i < coll2.length; i++)
			{
				obj = coll2[i];
				sTagName = obj.name;
					if ((obj.value != "") && (!isNaN(obj.value)))
					{
						Qty2 += parseInt(obj.value);
						sID = sTagName.substr(sTagName.indexOf('_') + 1);

						if (SrcForm.elements("hdGdPrice_" + sID) != null) 
						{
							if (SrcForm.elements("hdGdPrice_" + sID).value != '') 
							{
								HaveTotal++;
								Total2 = '';
								Total2 = parseInt(obj.value) * parseFloat(SrcForm.elements("hdGdPrice_" + sID).value * 100);
								Total2 = Math.round(Total2) / 100;
								Total += parseInt(obj.value) * parseFloat(SrcForm.elements("hdGdPrice_" + sID).value * 100);
								if (document.all.item("Show_SingleTotal_2_" + sID) != null) 
									document.all.item("Show_SingleTotal_2_" + sID).innerText = Total2;
							}
						}
					}
			}

		if (document.all.item("Show_SumQty2") != null) 
			Show_SumQty2.innerText = Qty2;
		if ((HaveTotal > 0) && (document.all.item("Show_SumTotal2") != null))
			Show_SumTotal2.innerText = Math.round(Total) / 100;

	}
}


function CheckOneItem(objName) 
{
  var SrcForm;
	var i = 0;
	var Cnt = 0;

	SrcForm = document.forms[0];
	coll = SrcForm.elements(objName);
	if (coll != null) 
	{
		if (coll.length != null) 
		{
			for (i = 0; i < coll.length; i++) 
			{
				if (coll[i].checked == true) 
					Cnt++;
			}
		}
		else
		{
			for (i = 0; i <document.all.length; i++) 
			{
				
				coll = document.all(i);
				if ((coll.type == 'checkbox') && (coll.checked == true))
				{
					Cnt++;
				}
			}
		}
	}

	
	if (Cnt != 1) 
	{
	  alert('只能选择一个');
		return false;
	}
	return true;

}


function CheckAndSetRecCnt(ObjName1, ObjName2) 
{

  var coll
	var coll2, coll3;
	var i, j, k;
	
	coll2 = new Array();
	coll3 = new Array();
	coll = document.forms[0].elements;
	j = 0;
	k = 0;

	for (i = 0; i <coll.length; i++) 
	{
		sTagName = coll(i).name;
		if ((sTagName.indexOf(ObjName1) > -1) && (coll(i).value != ''))
		{
			coll2[j] = coll(i);
			j++;
		}
		if ((sTagName.indexOf(ObjName2) > -1) && (coll(i).value != ''))
		{
			coll3[k] = coll(i);
			k++;
		}
	}

	k = 0;
	for (i = 0; i <coll3.length; i++) 
	{
	  if (isNaN(coll3[i].value)) 
		{
			alert('存在不是数字的值');
			return false;
		}
	  if (coll3[i].value < 0) 
		{
			alert('数量不能小于0');
			return false;
		}
		k++;
	}
	document.forms[0].hdRecCnt.value = k.toString(10);//coll3.length;

	if (document.forms[0].hdRecCnt.value == '')
	{
	  alert('你的操作有错误,请尝试重新点击"保存"按钮');
		return false;
	}

	for (i = 0; i <coll2.length; i++) 
	{
		for (j = 0; j <coll2.length; j++) 
	  {
			if ((i != j) && (coll2[i].value == coll2[j].value))
	    {
				alert('存在重复,不能继续操作');
	      return false;
	    }
	  }
	}
	return true;
}



function CompareValue(obj1, obj2) 
{
	var a, b;
	a = parseInt(obj1.value);
	b = parseInt(obj2.value);
	if (a == b) 
    return 0;
  if (a > b) 
    return 1;
  if (a < b) 
    return -1;
}


function Move_ByKey(id1, id2, LeftPos, RightPos)
{

	var td_obj_1, td_obj_2;
	var tr_obj_1, tr_obj_2;

	if (id1 != '') 
	{
		//左边的OBJECT,向上,向右,向下移动
		//不向上和下移动的条件是TR的ID=-1
		if (event.srcElement.id==id1)
		{
			if (event.keyCode == 38)
			{
				td_obj_1 = event.srcElement.parentElement;
				tr_obj_1 = td_obj_1.parentElement;
				
				tr_obj_2 = tr_obj_1.previousSibling;
				if ((tr_obj_2 != null) && (tr_obj_2.id != '-1'))
					tr_obj_2.all[LeftPos].focus();
			}

			if (id2 != '') 
			{
				if (event.keyCode == 39)
				{
					td_obj_1 = event.srcElement.parentElement;
					tr_obj_1 = td_obj_1.parentElement;
					tr_obj_1.all[RightPos].focus();
				}			  
			}

			if (event.keyCode == 40)
			{
				td_obj_1 = event.srcElement.parentElement;
				tr_obj_1 = td_obj_1.parentElement;
				
				tr_obj_2 = tr_obj_1.nextSibling;
				if ((tr_obj_2 != null) && (tr_obj_2.id != '-1'))
					tr_obj_2.all[LeftPos].focus();
			}
		}	  
	}

	if (id2 != '') 
	{
		//右边的OBJECT,向上,向左,向下移动
		//不向上和下移动的条件是TR的ID=-1
		if (event.srcElement.id==id2)
		{
			if (id1 != '') 
			{
				if (event.keyCode == 37)
				{
					td_obj_1 = event.srcElement.parentElement;
					tr_obj_1 = td_obj_1.parentElement;
					tr_obj_1.all[LeftPos].focus();
				}
			}

			if (event.keyCode == 38)
			{
				td_obj_1 = event.srcElement.parentElement;
				tr_obj_1 = td_obj_1.parentElement;
				
				tr_obj_2 = tr_obj_1.previousSibling;
				if ((tr_obj_2 != null) && (tr_obj_2.id != '-1'))
					tr_obj_2.all[RightPos].focus();
			}

			if (event.keyCode == 40)
			{
				td_obj_1 = event.srcElement.parentElement;
				tr_obj_1 = td_obj_1.parentElement;
				
				tr_obj_2 = tr_obj_1.nextSibling;
				if ((tr_obj_2 != null) && (tr_obj_2.id != '-1'))
					tr_obj_2.all[RightPos].focus();
			}	
		}
	}
}

function CheckRadioChecked(radioName) 
{
  var collection;
	var i,j;
 
	j = 0;
	collection = document.all;
	
	if (collection == null) 
	{
		return false;
	}
	
	for (i=0;i<collection.length;i++) 
	{
		if ((collection[i].checked) && (collection[i].name == radioName) && (collection[i].type == 'radio'))
			 j++;
	}

	if (j == 1) 
	{
	  return true;
	}	
	else
	{
		alert('请选择一个项目');
		return false;
	}	

}

function StrToDate(s) 
{
  var syear, smonth, sday;
	var i;
	var d;
	i = s.indexOf('.');
	syear = s.substr(0, i);
	s = s.substr(i + 1);

	i = s.indexOf('.');
	smonth = s.substr(0, i) - 1;

	sday = s.substr(i + 1);

	d = new Date(syear, smonth, sday);

	return d;
}

function CheckDateRange(obj, DateRangeNumber) 
{
  var s;
	var d, UserDate;

	s = obj.value;
	d = new Date();
	d.setDate(d.getDate() + DateRangeNumber);

	UserDate = StrToDate(s);

	if (UserDate > d) 
	{
		alert('日期超过允许范围,最大允许' + DateRangeNumber + '天')
		obj.focus();
		return false;
	}
	else
		return true;
}

function	SelectAllOrResetAll(objName)
{
	//只会选择Name＝chkNumCls的复选框，除非是已经全选才执行全否
	var SrcForm = document.forms[0];
	var coll, obj;
	var i, k;
	var sName;
	sName = objName;
	if (sName == '') 
	  sName = 'chkNumCls';
	
	k= 0;

	coll = SrcForm.elements(sName);
	if (coll == null)
		return;

	if (coll.length == null)
	{
		coll = document.forms[0].item(sName);
		coll = new Array(coll);
	}

	for (i = 0; i < coll.length; i++)
	{
		obj = coll[i];
		if (obj.checked == true)
			k++;
	}

	if (k == coll.length)
	{
		for (i = 0; i < coll.length; i++)
		{
			obj = coll[i];
			obj.checked = false;
		}
	}
	else
	{
		for (i = 0; i < coll.length; i++)
		{
			obj = coll[i];
			obj.checked = true;
		}
	}
}

function getCheckBoxStat(objName, sMsg) 
{
  var coll;
	var i;
	coll = document.forms[0].elements(objName);
	
	if (coll == null) 
	{
	  alert(sMsg + '\n\n（列表为空）');
		return false;
	}
	else{
		if (coll.length == null) 
		{
		  coll = new Array(coll);
		}
		for (i = 0; i < coll.length; i++) 
		{
			if (coll[i].checked) 
			{
				return true;
			}
		}
		alert(sMsg);
		return false;
	}
return false;
}


function getRadioStat(objName, sMsg) 
{
  var coll;
	var i;
	coll = document.forms[0].elements(objName);
	if (coll == null) 
	{
	  alert(sMsg + '\n\n（列表为空）');
		return false;
	}
	if (coll.length == null)
	{
		if (coll.checked)
		{
			return true;
		}
	}
	else{
		for (i = 0; i < coll.length; i++) 
		{
			if (coll[i].checked) 
			{
				return true;
			}
		}
		alert(sMsg);
		return false;
	}
alert(sMsg);
return false;
}

function CheckType(obj, atype) 
{
  if (atype == 'DATE') 
  {
    if (isValidDateTime(obj.value) == false) 
    {
      alert('查询条件错误，不能执行查询！');
			return false;
    }
  }

	return true;
}

function CheckSubmit(O1, T1, O2, T2, O3, T3, O4, T4, O5, T5, O6, T6, O7, T7, O8, T8, O9, T9) 
{
  if (!CheckType(O1, T1)) {return false;}
  if (!CheckType(O2, T2)) {return false;}
  if (!CheckType(O3, T3)) {return false;}
  if (!CheckType(O4, T4)) {return false;}
  if (!CheckType(O5, T5)) {return false;}
  if (!CheckType(O6, T6)) {return false;}
  if (!CheckType(O7, T7)) {return false;}
  if (!CheckType(O8, T8)) {return false;}
  if (!CheckType(O9, T9)) {return false;}

	return true;
}