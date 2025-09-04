function btnSelectAll(object)
{	//选中所有选择框,object=form
	for(var i=0; i<object.length; i++)
		if((object(i).type=="checkbox")&&(object(i).name=="chkRT" || object(i).name=="chkRTGroup"))
			object(i).checked=true;
	//return true;
}

function btnSelectNull(object)
{	//清除所有选择框,object=form
	for(var i=0; i<object.length; i++)
		if((object(i).type=="checkbox")&&(object(i).name=="chkRT" || object(i).name=="chkRTGroup"))
			object(i).checked=false;
	//return true;
}

function btnSelectAll1(object)
{	//选中所有选择框,object=form
	for(var i=0; i<object.length; i++)
		if((object(i).type=="checkbox")&&(object(i).name=="chkGrp"))
			object(i).checked=true;
	//return true;
}

function btnSelectNull1(object)
{	//清除所有选择框,object=form
	for(var i=0; i<object.length; i++)
		if((object(i).type=="checkbox")&&(object(i).name=="chkGrp"))
			object(i).checked=false;
	//return true;
}


function checkCount(obj1,obj2,obj3){
	var str="";
	var str1="";
	for(var i=0; i<obj1.length; i++){
		if((obj1(i).type=="checkbox") && (obj1(i).checked) && (obj1(i).name=="chkRT"))
			str=str + "'" + obj1(i).value + "',";
		if((obj1(i).type=="checkbox") && (obj1(i).checked) && (obj1(i).name=="chkGrp"))
			str1=str1 + obj1(i).value + ",";
	}
	obj2.value=str;
	obj3.value=str1;


}
