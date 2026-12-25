---
type: interface
interface: INote
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# INote

Allows you to get standard note information.

## Remarks

Important: Compound notes are no longer creatable through the SOLIDWORKS Design user interface. As such, they are a legacy annotation type. SOLIDWORKS APIs that work on compound notes should only be used with legacy SOLIDWORKS files. ISketchBlockDefinition and ISketchBlockInstance can be used to mimic the functionality of compound notes. See Block Definitions and Block Instances.

## Examples

- [Get Notes from New or Existing Title Block (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Notes_from_New_or_Existing_Title_Block_Example_CSharp.htm)
- [Get Notes from New or Existing Title Block (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Notes_from_New_or_Existing_Title_Block_Example_VBNET.htm)
- [Get Notes from New or Existing Title Block (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Notes_from_New_or_Existing_Title_Block_Example_VB.htm)
- [Anchor a Note (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Anchor_a_Note_Example_VB.htm)
- [Anchor a Note (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Anchor_a_Note_Example_VBNET.htm)
- [Anchor a Note (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Anchor_a_Note_Example_CSharp.htm)

## See Also

- `IModelDoc2.InsertNewNote3`
- `IAnnotation`

## Accessors

- `IAnnotation.GetSpecificAnnotation`
- `IAnnotation.IGetSpecificAnnotation`
- `IBalloonStack.AddTo`
- `IBalloonStack.IGetStack`
- `IBalloonStack.Master`
- `IBalloonStack.Stack`
- `ICThread.ThreadCallout`
- `IDrawingDoc.AutoBalloon5`
- `IDrawingDoc.CreateText2`
- `IDrawingDoc.ICreateText2`
- `IDrawingDoc.InsertRevisionSymbol`
- `IFeatureManager.InsertSecurityNote`
- `IModelDoc2.InsertNote`
- `IModelDoc2.IInsertNote`
- `IModelDocExtension.EditBalloonProperties2`
- `IModelDocExtension.InsertBOMBalloon2`
- `IModelDocExtension.InsertStackedBalloon2`
- `INote.GetNext`
- `INote.IGetNext`
- `IPartDoc.InsertBendNotes`
- `IRevisionTableAnnotation.GetRevisionSymbols`
- `IRevisionTableAnnotation.IGetRevisionSymbols`
- `ISketchBlockDefinition.GetNotes`
- `ISketchBlockDefinition.IGetNotes`
- `ISketchBlockInstance.GetAttributes`
- `ISketchBlockInstance.IGetAttributes`
- `IView.GetFirstNote`
- `IView.IGetFirstNote`
- `IView.GetNotes`
