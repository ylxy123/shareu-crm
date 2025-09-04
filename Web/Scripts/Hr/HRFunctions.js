function add_tr()
{
	var tr,td;
	var obj = add_tr.arguments[0];	
	//var iColumns = tab_family.rows.length;	
	tr = obj.insertRow();
	for (var i =1; i<add_tr.arguments.length;i++)
	{
		td = tr.insertCell();
		td.insertAdjacentHTML('afterbegin',add_tr.arguments[i]);
	}
	td = tr.insertCell();	
	td.insertAdjacentHTML('afterbegin','<input class="NormalSbt" type="button" value="删除" onclick="javascript:del_tr()">');
	//alert(iColumns);
	
}
function add_tr1()
{
	var tr,td;
	var obj = add_tr1.arguments[0];	
	//var iColumns = tab_family.rows.length;	
	tr = obj.insertRow();
	for (var i =1; i<add_tr1.arguments.length;i++)
	{
		td = tr.insertCell();
		td.insertAdjacentHTML('afterbegin',add_tr1.arguments[i]);
		td.className ='NewTd2';
	}
	//alert(iColumns);
}
function add_trDetail()
{
	var tr,td;
	var obj = add_trDetail.arguments[0];	
	//var iColumns = tab_family.rows.length;	
	tr = obj.insertRow();
	for (var i =1; i<add_trDetail.arguments.length;i++)
	{
		td = tr.insertCell();
		td.insertAdjacentHTML('afterbegin',add_trDetail.arguments[i]);
	}
	
}

function del_tr()
{
	var tr;
	tr = event.srcElement.parentElement.parentElement;
	tr.removeNode(true);
}
function del_tr1()
{
	var tr;
	tr = event.srcElement.parentElement.parentElement.parentElement.parentElement.parentElement.parentElement;
	tr.removeNode(true);
}
function add_workxp()
{	var iColumns = tab_workxp.rows.length;
	add_tr(tab_workxp,
		'<INPUT TYPE="text" NAME="WORKXPCOMPANY_'+(iColumns-1)+'" maxlength="32" size=16 value="">',
		'<INPUT TYPE="text" NAME="WORKXPSTARTDATE_'+(iColumns-1)+'" maxlength="10" size=10 value="">',
		'<INPUT TYPE="text" NAME="WORKXPENDDATE_'+(iColumns-1)+'" maxlength="10" size=10 value="">',
		'<INPUT TYPE="text" NAME="WORKXPPOSITION_'+(iColumns-1)+'" maxlength="32" size=10 value="">',
		'<INPUT TYPE="text" NAME="WORKXPPROVEPERSON_'+(iColumns-1)+'" maxlength="32" size=15 value="">',
		'<INPUT TYPE="text" NAME="WORKXPPHONE_'+(iColumns-1)+'" maxlength="32" size=15 value="">',
		'<INPUT TYPE="text" NAME="WORKXPMEMO_'+(iColumns-1)+'" maxlength="32" size=20 value="">');
}
function add_educationxp()
{	var iColumns = tab_educationxp.rows.length;
	add_tr(tab_educationxp,
		'<INPUT TYPE="text" NAME="EDUCATIONXPSCHOOL_'+(iColumns-1)+'" maxlength="32" size=16 value="">',
		'<INPUT TYPE="text" NAME="EDUCATIONXPTYPE_'+(iColumns-1)+'" maxlength="16" size=10 value="">',
		'<INPUT TYPE="text" NAME="EDUCATIONXPSTARTDATE_'+(iColumns-1)+'" maxlength="10" size=10 value="">',
		'<INPUT TYPE="text" NAME="EDUCATIONXPENDDATE_'+(iColumns-1)+'" maxlength="10" size=10 value="">',
		'<INPUT TYPE="text" NAME="EDUCATIONXPMAJOR_'+(iColumns-1)+'" maxlength="32" size=10 value="">',
		'<INPUT TYPE="text" NAME="EDUCATIONXPCERTIFICATION_'+(iColumns-1)+'" maxlength="64" size=10 value="">',
		'<INPUT TYPE="text" NAME="EDUCATIONXPPROVEPERSON_'+(iColumns-1)+'" maxlength="32" size=10 value="">',
		'<INPUT TYPE="text" NAME="EDUCATIONXPPHONE_'+(iColumns-1)+'" maxlength="32" size=10 value="">',
		'<INPUT TYPE="text" NAME="EDUCATIONXPDURATION_'+(iColumns-1)+'" maxlength="32" size=10 value="">');
}

function add_family()//除了这个剩下的都是把线挪到后边去了
{	var iColumns = tab_family.rows.length;	
	add_tr(tab_family,
		'<INPUT TYPE="text" NAME="NAME_'+(iColumns-1)+'" size=8 maxlength="32" value="">',
		'<INPUT TYPE="text" NAME="EDUCATION_'+(iColumns-1)+'" maxlength="32" size=8 value="">',
		'<INPUT TYPE="text" NAME="BIRTHYEAR_'+(iColumns-1)+'" maxlength="10" size=8 value="">',
		'<INPUT TYPE="text" NAME="BIRTHDAY_'+(iColumns-1)+'" maxlength="10" size=8 value="">',
		'<INPUT TYPE="text" NAME="RELATION_'+(iColumns-1)+'" maxlength="8" size=8 value="">',
		'<INPUT TYPE="text" NAME="UNIT_'+(iColumns-1)+'" maxlength="32" size=20 value="">',
		'<INPUT TYPE="text" NAME="POSITION_'+(iColumns-1)+'" maxlength="32" size=8 value="">',
		'<INPUT TYPE="text" NAME="PHONE_'+(iColumns-1)+'" maxlength="32" size=8 value="">',
		'<INPUT TYPE="text" NAME="IDCARD_'+(iColumns-1)+'" maxlength="18" size=8 value="">',
		'<INPUT TYPE="text" NAME="MARRIEDDATE_'+(iColumns-1)+'" maxlength="10" size=8 value="">');
	
}
function add_train()
{	var iColumns = tab_train.rows.length;	
	add_tr(tab_train,
		'<INPUT TYPE="text" NAME="TRAINCOURSE_'+(iColumns-1)+'" size=10 maxlength="32" value="">',
		'<INPUT TYPE="text" NAME="TRAINORGAN_'+(iColumns-1)+'" maxlength="32" size=10 value="">',
		'<INPUT TYPE="text" NAME="TRAINTRAINBTIME_'+(iColumns-1)+'" maxlength="10" size=10 value="">',
		'<INPUT TYPE="text" NAME="TRAINTRAINETIME_'+(iColumns-1)+'" maxlength="10" size=10 value="">',
		'<INPUT TYPE="text" NAME="TRAINTEACHERNAME_'+(iColumns-1)+'" maxlength="10" size=12 value="">',
		'<INPUT TYPE="text" NAME="TRAINRESULT_'+(iColumns-1)+'" maxlength="32" size=10 value="">',
		'<INPUT TYPE="text" NAME="TRAINCOST1_'+(iColumns-1)+'" maxlength="32" size=10 value="">',
		'<INPUT TYPE="text" NAME="TRAINCOSTSOURCE_'+(iColumns-1)+'" maxlength="32" size=10 value="">',
		'<INPUT TYPE="text" NAME="TRAINMEMO_'+(iColumns-1)+'" maxlength="30" size=10 value="">');
}



function add_vacation()
{	var iColumns = tab_vacation.rows.length;
	add_tr(tab_vacation,
		'<INPUT TYPE="text" NAME="VACATIONTYPE_'+(iColumns-1)+'" maxlength="16" size=10 value="">',
		'<INPUT TYPE="text" NAME="VACATIONSTARTTIME_'+(iColumns-1)+'" maxlength="10" size=10 value="">',
		'<INPUT TYPE="text" NAME="VACATIONENDTIME_'+(iColumns-1)+'" maxlength="10" size=10 value="">',
		'<INPUT TYPE="text" NAME="VACATIONTOTALTIME_'+(iColumns-1)+'" maxlength="10" size=10 value="">',
		'<INPUT TYPE="text" NAME="VACATIONWORKTRAN_'+(iColumns-1)+'" maxlength="512" size=31 value="">',
		'<INPUT TYPE="text" NAME="VACATIONMEMO_'+(iColumns-1)+'" maxlength="512" size=32 value="">');
}

function checkreward(obj)
{
	if (!isValidDate(obj.value)) {
		alert("日期格式不正确YYYY.MM.DD！") 
		obj.focus();
	}

}
function add_reward()
{	var iColumns = tab_reward.rows.length;
	add_tr(tab_reward,
		'<INPUT TYPE="text" NAME="REWARDATIME_'+(iColumns-1)+'" style="width:100%" maxlength=10 value="" onblur="checkreward(this)">',
		'<SELECT NAME="REWARDTYPE_'+(iColumns-1)+'" style="width:100%"><option value="">--请选择--</option><option value="嘉奖">嘉奖</option><option value="惩罚">惩罚</option></SELECT>',
		'<INPUT TYPE="text" NAME="REWARDCOST_'+(iColumns-1)+'" maxlength="10" style="width:100%" >',
		'<INPUT TYPE="text" NAME="REWARDMEMO_'+(iColumns-1)+'" maxlength="128" style="width:100%" value="">');
}
function add_contract()
{	var iColumns = tab_contract.rows.length;
	add_tr(tab_contract,
		'<INPUT TYPE="text" NAME="CONTRACTTYPE_'+(iColumns-1)+'" maxlength="10" maxlength="32" size=10 value="">',
		'<INPUT TYPE="text" NAME="CONTRACTCOMPANY_'+(iColumns-1)+'" maxlength="32" maxlength="32" size=16 value="">',
		'<INPUT TYPE="text" NAME="CONTRACTSTARTDATE_'+(iColumns-1)+'" maxlength="10" maxlength="10" size=10 value="">',
		'<INPUT TYPE="text" NAME="CONTRACTENDDATE1_'+(iColumns-1)+'" maxlength="10" maxlength="10" size=10 value="">',
		'<INPUT TYPE="text" NAME="CONTRACTPROBATION_'+(iColumns-1)+'" maxlength="3" maxlength="10" size=10 value="">',
		'<INPUT TYPE="text" NAME="CONTRACTENDDATE2_'+(iColumns-1)+'" maxlength="32" maxlength="10" size=12 value="">',
		'<INPUT TYPE="text" NAME="CONTRACTDOCADDRESS_'+(iColumns-1)+'" maxlength="32" size=24 value="">',
		'<INPUT TYPE="text" NAME="CONTRACTMEMO_'+(iColumns-1)+'" maxlength="32"  size=15 value="">');
}
function add_sijin()
{	var iColumns = tab_sijin.rows.length;
	add_tr(tab_sijin,
		'<INPUT TYPE="text" NAME="SIJINBASEMONEY_'+(iColumns-1)+'" style="width:100%" maxlength=10 value="">',
		'<INPUT TYPE="text" NAME="SIJINPERSON_'+(iColumns-1)+'" style="width:100%" maxlength=10 value="">',
		'<INPUT TYPE="text" NAME="SIJINCOMPANY_'+(iColumns-1)+'" style="width:100%" maxlength=10 value="">',
		'<INPUT TYPE="text" NAME="SIJINSTARTDATE_'+(iColumns-1)+'" style="width:100%" maxlength=10 value="">',
		'<INPUT TYPE="text" NAME="SIJINENDDATE_'+(iColumns-1)+'" style="width:100%" maxlength=10 value="">',
		'<INPUT TYPE="text" NAME="SIJINMEMO_'+(iColumns-1)+'" style="width:100%" maxlength=10 value="">');

}
function checksalary(obj)
{
	if (isInteger(obj.value))
	{
		if (isPositiveNumber(obj)) return false;
	}
	else{
		alert("您填写的不是整数！")
		obj.focus();
		return false;
	}
}
function add_salary()
{	var iColumns = tab_salary.rows.length;
	add_tr(tab_salary,
		'<INPUT TYPE="text" NAME="SALARYSALARY1_'+(iColumns-1)+'" style="width:100%" maxlength=12 value="" onblur="isPositiveNumber(this)">',
		'<INPUT TYPE="text" NAME="SALARYADJUST1_'+(iColumns-1)+'" style="width:100%" maxlength=2 value="" onblur="checksalary(this)">',
		'<INPUT TYPE="text" NAME="SALARYADJUSTDATE_'+(iColumns-1)+'" style="width:100%" maxlength=10 value="">',
		'<INPUT TYPE="text" NAME="SALARYSALARY2_'+(iColumns-1)+'" style="width:100%" maxlength=12 value="">',
		'<INPUT TYPE="text" NAME="SALARYMEMO_'+(iColumns-1)+'" style="width:100%" maxlength=256 value="">');

}
function add_probation()
{	var iColumns = tab_probation.rows.length;
	add_tr(tab_probation,
		'<select NAME="PROBATIONATYPE_'+(iColumns-1)+'" style="width:100%"><option value="正常期">正常期</option><option value="延长期">延长期</option></select>',
		'<INPUT TYPE="text" NAME="PROBATIONLENGTH_'+(iColumns-1)+'" maxlength="2" style="width:100%" value="">',
		'<INPUT TYPE="text" NAME="PROBATIONSTARTDATE_'+(iColumns-1)+'" maxlength="10" style="width:100%" value="">',
		'<INPUT TYPE="text" NAME="PROBATIONENDDATE_'+(iColumns-1)+'" maxlength="10" style="width:100%" value="">',
		'<select NAME="PROBATIONRESULT_'+(iColumns-1)+'" style="width:100%"><option value="">--请选择--<option value="合格">合格</option><option value="延长试用期">延长试用期</option><option value="不合格">不合格</option></select>');
}
function add_hr_transfer()
{
	var obj, tr, str;//TRANSFER		
	obj =tab_hr_transfer;// ？这样就太死板了event.srcElement.parentElement.parentElement.parentElement.parentElement;
	var iColumns = obj.rows.length;
	//alert(iColumns);
	str='<table cellpadding="1" cellspacing="0" border="0" width="100%">'
		+'<col style="width:12%">'
		+'<col style="width:13%">'
		+'<col style="width:12%">'
		+'<col style="width:13%">'
		+'<col style="width:12%">'
		+'<col style="width:13%">'
		+'<col style="width:12%">'
		+'<col style="width:13%">'
		+'<tr>'
		+'<td>异动类型</td>'+'<td><select NAME="TRANSFERTYPE_'+iColumns+'" style="width:100%"><option value="异动单">异动单</option><option value="离职单">离职单</option></select></td>'
		+'<td>异动性质</td>'+'<td><select NAME="TRANSFERSTATE_'+iColumns+'" style="width:100%"><option value="0">平调<option value="1">晋升</option><option value="2">转正</option><option value="3">降职</option><option value="4">退休</option><option value="5">辞职</option><option value="6">辞退</option><option value="7">死亡</option></select></td>'
		+'<td>异动前员工状态</td>'+'<td><select name="TRANSFERSTAT1_'+iColumns+'"style="width:100%"><option value="">--请选择--</option><option value="0">未转正</option><option value="1">已转正</option><option value="2">已退休</option><option value="3">已离职</option><option value="4">已辞退</option><option value="5">已死亡</option><option value="6">学生</option><option value="7">协保</option><option value="8">下岗</option><option value="9">其它</option></select></td>'
		+'<td>异动后员工状态</td>'+'<td><select name="TRANSFERSTAT2_'+iColumns+'"style="width:100%"><option value="">--请选择--</option><option value="0">未转正</option><option value="1">已转正</option><option value="2">已退休</option><option value="3">已离职</option><option value="4">已辞退</option><option value="5">已死亡</option><option value="6">学生</option><option value="7">协保</option><option value="8">下岗</option><option value="9">其它</option></select></td>'
		+'</tr>'	
		+'<tr>'
		+'<td>调整前部门</td>'+'<td><INPUT TYPE="text" NAME="TRANSFERDEPTGID1_'+iColumns+'" maxlength="20" style="width:100%" value=""></td>'
		+'<td>调整后部门</td>'+'<td><INPUT TYPE="text" NAME="TRANSFERDEPTGID2_'+iColumns+'" maxlength="20" style="width:100%" value=""></td>'
		+'<td>调整前职级</td>'
		+'<td><select name="TRANSFERPOSITIONLEVEL1_'+iColumns+'" style="width:100%"><option value="">--请选择--</option><option value="T2">T2</option><option value="T1">T1</option><option value="MS3">MS3</option><option value="MS2">MS2</option><option value="MS1">MS1</option><option value="M3">M3</option><option value="M2">M2</option><option value="M1">M1</option><option value="SJ3">SJ3</option><option value="SJ2">SJ2</option><option value="SJ1">SJ1</option><option value="O3">O3</option><option value="O2">O2</option><option value="O1">O1</option><option value="W3">W3</option><option value="W2">W2</option><option value="W1">W1</option><option value="WT">WT</option></select></td>'
		+'<td>调整后职级</td>'
		+'<td><select name="TRANSFERPOSITIONLEVEL2_'+iColumns+'" style="width:100%"><option value="">--请选择--</option><option value="T2">T2</option><option value="T1">T1</option><option value="MS3">MS3</option><option value="MS2">MS2</option><option value="MS1">MS1</option><option value="M3">M3</option><option value="M2">M2</option><option value="M1">M1</option><option value="SJ3">SJ3</option><option value="SJ2">SJ2</option><option value="SJ1">SJ1</option><option value="O3">O3</option><option value="O2">O2</option><option value="O1">O1</option><option value="W3">W3</option><option value="W2">W2</option><option value="W1">W1</option><option value="WT">WT</option></select></td>'
		+'</tr>'
		+'<tr>'
		+'<td>调整前职务</td>'+'<td><select  name="TRANSFERPOSITION1_'+iColumns+'"style="width:100%"><option value="">--请选择--</option><option value="督导">督导</option><option value="店长">店长</option><option value="店员">店员</option><option value="地区经理">地区经理</option><option value="部门经理">部门经理</option><option value="经理">经理</option><option value="主管">主管</option>	<option value="助理">助理</option><option value="信息维护员">信息维护员</option><option value="网点发展员">网点发展员</option><option value="办公室主任">办公室主任</option><option value="会计">会计</option><option value="出纳">出纳</option></select></td>'
		+'<td>调整后职务</td>'+'<td><select  name="TRANSFERPOSITION2_'+iColumns+'"style="width:100%"><option value="">--请选择--</option><option value="督导">督导</option><option value="店长">店长</option><option value="店员">店员</option><option value="地区经理">地区经理</option><option value="部门经理">部门经理</option><option value="经理">经理</option><option value="主管">主管</option>	<option value="助理">助理</option><option value="信息维护员">信息维护员</option><option value="网点发展员">网点发展员</option><option value="办公室主任">办公室主任</option><option value="会计">会计</option><option value="出纳">出纳</option></select></td>'
		+'<td>离职理由</td>'+'<td><INPUT TYPE="text" NAME="TRANSFERLEAVEREASON_'+iColumns+'" maxlength="20" style="width:100%" value=""></td>'
		+'<td>其他</td>'+'<td><INPUT TYPE="text" NAME="TRANSFERWORKTRAN_'+iColumns+'" maxlength="20" style="width:100%" value=""></td>'
		+'</tr>'
		+'<tr>'
		+'<td>理由</td>'+'<td><INPUT TYPE="text" NAME="TRANSFERREASON_'+iColumns+'" maxlength="20" style="width:100%" value=""></td>'
		+'<td>备注</td>'+'<td><INPUT TYPE="text" NAME="TRANSFERMEMO_'+iColumns+'" maxlength="20" style="width:100%" value=""></td>'
		//+'<td></td><td>a</td><td>a</td>'
		+'<td colspan=4 align=right><input class="NormalSbt" type="button" value="删除" onclick="javascript:del_tr1()"></td>'
		+'</tr>'
		+'</table>'
		+ '<hr size="1" color="white">';
	tr = obj.insertRow();
	td = tr.insertCell();
	td.insertAdjacentHTML('afterbegin', str);
	//td.className = 'NewTd';
	//td.colSpan = '8';
}

function check()
{var obj, obj2, array1, array2;


	//------------------非空字段检查------------------------
	array1 = new Array('CODE','NAME','DEPTNAME','STAT');
	array2 = new Array('工号','姓名','所属部门','状态');
	//检查工号是否为空
	for (var i = 0; i < array1.length; i++)
	{
		obj = eval('frmEmp.' + array1[i]);
		if(obj.value == '')
		{
			alert(array2[i] + '不能为空，请修改。');
			Show(part1,Menu1);
			if (obj.type != 'select-one') obj.select();
			obj.focus();
			return false;
		}
	}
	
	//姓名检查
	obj = eval('frmEmp.NAME');
	if(IsEmpName(obj.value) == false)
	{
		alert('员工姓名不正确，只能包括汉字、英文字母、点号和空格');
		Show(part1,Menu1);
		if (obj.type != 'select-one') obj.select();
		obj.focus();
		return false;
	}

	//---------------------日期检查------------------------
	//part1
	array1 = new Array('OLDORGDATE','DOCTIME','SIGNDATE','ENDDATE','WORKSTARTDATE',
		'JOINDATE','LEAVEDATE','ADJUSTDATE','NEXTADJUSTDATE',
		'FULI_STARTDATE','FULI_ENDDATE','ZHUANZHENGDATE');
	for (var i = 0; i < array1.length; i++)
	{
		obj = eval('frmEmp.' + array1[i]);
		if(!IsValidDate(obj.value, true))
		{
			alert(obj.value + ' 不是合法的日期，日期格式：YYYY.MM.DD');
			Show(part1,Menu1);
			obj.select();
			obj.focus();
			return false;
		}
	}

	//part2
	array1 = new Array('BIRTHDAY','RTDAY','RDDAY','HKDATE','MARRIEDDATE');
	for (var i = 0; i < array1.length; i++)
	{
		obj = eval('frmEmp.' + array1[i]);
		if(!IsValidDate(obj.value, true))
		{
			alert(obj.value + ' 不是合法的日期，日期格式：YYYY.MM.DD');
			Show(part2,Menu2);
			obj.select();
			obj.focus();
			return false;
		}
	}

	//part3
	obj = eval('frmEmp.GRDATE');
	if(!IsValidDate(obj.value, true))
	{
		alert(obj.value + ' 不是合法的日期，日期格式：YYYY.MM.DD');
		Show(part3,Menu3);
		obj.select();
		obj.focus();
		return false;
	}

	//float
	obj = eval('frmEmp.SALARY');
	if (isNaN(obj.value) || obj.value <0)
	{
		alert(obj.value + '不是合法的数字');
		Show(part1,Menu1);
		obj.select();
		obj.focus();
		return false;
	}
	
	obj = eval('frmEmp.BEHAVIOR');
	if (isNaN(obj.value) || obj.value <0)
	{
		alert(obj.value + '不是合法的数字');
		Show(part1,Menu1);
		obj.select();
		obj.focus();
		return false;
	}
	
	//int
	obj = eval('frmEmp.CHILDREN_NUM');
	if (!isInt(obj.value))
	{
		alert(obj.value + '不是合法的数字');
		Show(part2,Menu2);
		obj.select();
		obj.focus();
		return false;
	}

	obj = eval('frmEmp.STATURE');
	if (!isInt(obj.value))
	{
		alert(obj.value + '不是合法的数字');
		Show(part2,Menu2);
		obj.select();
		obj.focus();
		return false;
	}

	//idcard
	obj = eval('frmEmp.IDCARD');
	if (obj.value != '' && obj.value.length != 15 && obj.value.length != 18)
	{
		alert(obj.value + '不是合法的身份证号码，请修改。');
		Show(part2,Menu2);
		obj.select();
		obj.focus();
		return false;
	}
	
	//partneridcard
	obj = eval('frmEmp.PARTNERIDCARD');
	if (obj.value != '' && obj.value.length != 15 && obj.value.length != 18)
	{
		alert(obj.value + '不是合法的身份证号码，请修改。');
		Show(part2,Menu2);
		obj.select();
		obj.focus();
		return false;
	}

	//email
	obj = eval('frmEmp.EMAIL');
	if(!chkEmail(obj))
	{
		alert(obj.value + ' 不是合法的EMAIL');
		Show(part1,Menu1);
		obj.select();
		obj.focus();
		return false;
	}
	
	//zipcode
	obj = eval('frmEmp.ZIPCODE');
	if(obj.value !='' && (isNaN(obj.value) || obj.value.length != 6))
	{
		alert(obj.value + ' 不是合法的邮编');
		Show(part2,Menu2);
		obj.select();
		obj.focus();
		return false;
	}

	obj = eval('frmEmp.CURHKZIPCODE');
	if(obj.value !='' && (isNaN(obj.value) || obj.value.length != 6))
	{
		alert(obj.value + ' 不是合法的邮编');
		Show(part2,Menu2);
		obj.select();
		obj.focus();
		return false;
	}
	
	//长度检查
	obj = eval('frmEmp.EVALUATE');
	if(obj.value.length > 2000)
	{
		alert('职业生涯自我评估，超过最大长度');
		Show(part3,Menu3);
		obj.select();
		obj.focus();
		return false;
	}

	obj = eval('frmEmp.EXPECT');
	if(obj.value.length > 2000)
	{
		alert('个人职业期望，超过最大长度');
		Show(part3,Menu3);
		obj.select();
		obj.focus();
		return false;
	}

	//从表数据检查
	//date
	array1 = new Array(
		'WORKXP_STARTDATE',
		'WORKXP_ENDDATE',
		'EDUCATIONXP_STARTDATE',
		'EDUCATIONXP_ENDDATE',
		'FAMILY_BIRTHDAY',
		'FAMILY_MARRIEDDATE',
		'VACATION_STARTTIME',
		'VACATION_ENDTIME',
		'REWARD_ATIME',
		'CONTRACT_STARTDATE',
		'CONTRACT_ENDDATE',
		'CONTRACT_ENDDATE2',
		'SALARY_ADJUSTDATE',
		'PROBATION_STARTDATE',
		'PROBATION_ENDDATE');

	array2 = new Array('2','2','2','2','2','2','3','3','3','3','3','3','3','3','3');

	for (var i = 0; i < array1.length; i++)
	{
		obj2 = eval('frmEmp.' + array1[i]);
		if (obj2 != null)
		{
			if (obj2.length == null)
			{
				obj = obj2;
				if(!IsValidDate(obj.value, true))
				{
					alert(obj.value + ' 不是合法的日期，日期格式：YYYY.MM.DD');
					if (array2[i] == '1')
						Show(part1,Menu1);
					if (array2[i] == '2')
						Show(part2,Menu2);
					if (array2[i] == '3')
						Show(part3,Menu3);
					obj.select();
					obj.focus();
					return false;
				}
			}
			if (obj2.length != null)
			for (var r = 0; r < obj2.length; r++)
			{
				obj = obj2[r];
				if(!IsValidDate(obj.value, true))
				{
					alert(obj.value + ' 不是合法的日期，日期格式：YYYY.MM.DD');
					if (array2[i] == '1')
						Show(part1,Menu1);
					if (array2[i] == '2')
						Show(part2,Menu2);
					if (array2[i] == '3')
						Show(part3,Menu3);
					obj.select();
					obj.focus();
					return false;
				}
			}
		}
	}

	//int
	array1 = new Array(
		'CONTRACT_PROBATION',
		'SALARY_ADJUST',
		'PROBATION_LENGTH');

	array2 = new Array('3','3','3','3','3','3');

	for (var i = 0; i < array1.length; i++)
	{
		obj2 = eval('frmEmp.' + array1[i]);
		if (obj2 != null)
		{
			if (obj2.length == null)
			{
				obj = obj2;
				if (!isInt(obj.value))
				{
					alert(obj.value + '不是合法的整数');
					if (array2[i] == '1')
						Show(part1,Menu1);
					if (array2[i] == '2')
						Show(part2,Menu2);
					if (array2[i] == '3')
						Show(part3,Menu3);
					obj.select();
					obj.focus();
					return false;
				}
			}
			if (obj2.length != null)
			for (var r = 0; r < obj2.length; r++)
			{
				obj = obj2[r];
				if (!isInt(obj.value))
				{
					alert(obj.value + '不是合法的数字');
					if (array2[i] == '1')
						Show(part1,Menu1);
					if (array2[i] == '2')
						Show(part2,Menu2);
					if (array2[i] == '3')
						Show(part3,Menu3);
					obj.select();
					obj.focus();
					return false;
				}
			}
		}
	}

	//float
	array1 = new Array(
		'VACATION_TOTALTIME',
		'SIJIN_BASE_MONEY',
		'SIJIN_PERSON',
		'SIJIN_COMPANY',
		'SALARY_SALARY1',
		'SALARY_SALARY2');

	array2 = new Array('3','3','3','3','3','3');

	for (var i = 0; i < array1.length; i++)
	{
		obj2 = eval('frmEmp.' + array1[i]);
		if (obj2 != null)
		{
			if (obj2.length == null)
			{
				obj = obj2;
				if (isNaN(obj.value) || obj.value < 0)
				{
					alert(obj.value + '不是合法的数字');
					if (array2[i] == '1')
						Show(part1,Menu1);
					if (array2[i] == '2')
						Show(part2,Menu2);
					if (array2[i] == '3')
						Show(part3,Menu3);
					obj.select();
					obj.focus();
					return false;
				}
			}
			if (obj2.length != null)
			for (var r = 0; r < obj2.length; r++)
			{
				obj = obj2[r];
				if (isNaN(obj.value) || obj.value < 0)
				{
					alert(obj.value + '不是合法的数字');
					if (array2[i] == '1')
						Show(part1,Menu1);
					if (array2[i] == '2')
						Show(part2,Menu2);
					if (array2[i] == '3')
						Show(part3,Menu3);
					obj.select();
					obj.focus();
					return false;
				}
			}
		}
	}

	array1 = new Array('FAMILY_IDCARD');

	array2 = new Array('2');

	for (var i = 0; i < array1.length; i++)
	{
		obj2 = eval('frmEmp.' + array1[i]);
		if (obj2 != null)
		{
			if (obj2.length == null)
			{
				obj = obj2;
				if (obj.value != '' && obj.value.length != 15 && obj.value.length != 18)
				{
					alert(obj.value + '不是合法的身份证号');
					if (array2[i] == '1')
						Show(part1,Menu1);
					if (array2[i] == '2')
						Show(part2,Menu2);
					if (array2[i] == '3')
						Show(part3,Menu3);
					obj.select();
					obj.focus();
					return false;
				}
			}
			if (obj2.length != null)
			for (var r = 0; r < obj2.length; r++)
			{
				obj = obj2[r];
				if (obj.value != '' && obj.value.length != 15 && obj.value.length != 18)
				{
					alert(obj.value + '不是合法的身份证号');
					if (array2[i] == '1')
						Show(part1,Menu1);
					if (array2[i] == '2')
						Show(part2,Menu2);
					if (array2[i] == '3')
						Show(part3,Menu3);
					obj.select();
					obj.focus();
					return false;
				}
			}
		}
	}

	return true;
}

//页面分页
function Show(obj1,obj2){
	part1.style.display = 'none';
	part2.style.display = 'none';
	part3.style.display = 'none';
	obj1.style.display = '';

	Menu1.style.background = '#76A7DF';
	Menu2.style.background = '#76A7DF';
	Menu3.style.background = '#76A7DF';
	obj2.style.background = '#D8E4F2';
}