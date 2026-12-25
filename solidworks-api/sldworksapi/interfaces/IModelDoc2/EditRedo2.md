---
type: method
interface: IModelDoc2
member: EditRedo2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.EditRedo2

Repeats the specified number of actions in this SOLIDWORKS Design session.

## Signature

```csharp
void EditRedo2(System.Int32 Steps)
```

## Parameters

- `Steps` (System.Int32): Number of actions to repeat

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Fire Undo and Redo Pre- and Post-notifications in Part Document (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Undo_and_Redo_Pre-_and_Post-notifications_in_Part_Document_Example_CSharp.htm)
- [Fire Undo and Redo Pre- and Post-notifications in Part Document (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Undo_and_Redo_Pre_and_Post-notifications_in_Part_Document_Example_VBNET.htm)
- [Fire Undo and Redo Pre- and Post-notifications in Part Document (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Undo_and_Redo_Pre_and_Post-notifications_in_Part_Document_Example_VB6.htm)

## See Also

- `IModelDoc2.ClearUndoList`
- `IModelDoc2.SketchUndo`
- `IModelDocExtension.FinishRecordingUndoObject`
- `IModelDocExtension.StartRecordingUndoObject`
- `IModelDoc2.EditUndo2`
