/**
 * @license Copyright (c) 2003-2016, CKSource - Frederico Knabben. All rights reserved.
 * For licensing, see LICENSE.md or http://ckeditor.com/license
 */

CKEDITOR.editorConfig = function( config ) {
	// Define changes to default configuration here. For example:
	// config.language = 'fr';
	// config.uiColor = '#AADC6E';
	config.toolbar = 'Full';
	config.toolbar_Full =
	[
		{ name: 'plant1',	items : [ 'Cut','Copy','Paste','PasteText','PasteFromWord','Undo','Redo','-','NumberedList','BulletedList','-','Outdent','Indent','-','JustifyLeft','JustifyCenter','JustifyRight','JustifyBlock','-','BidiLtr','BidiRtl','Table','HorizontalRule', 'SpecialChar','Bold','Italic','Underline','-','TextColor','BGColor'] },
		{ name: 'plant2',	items : [ 'Font','FontSize' ] },
		{ name: 'plant3',	items : [ 'Maximize', 'ShowBlocks' ] }
	];
};
