---
type: method
interface: IModelDoc2
member: EditUndo2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.EditUndo2

Undoes the specified number of actions in the active SOLIDWORKS Design session.

## Signature

```csharp
void EditUndo2(System.Int32 Steps)
```

## Parameters

- `Steps` (System.Int32): Number of actions to undo

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Undo Feature and Fire Undo Post-Notify Event (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Undo_Feature_and_Fire_Undo_Post-Notify_Event_Example_VB.htm)
- [Undo Feature and Fire Undo Post-Notify Event (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Undo_Feature_and_Fire_Undo_Post-Notify_Event_Example_VBNET.htm)
- [Undo Feature and Fire Undo Post-Notify Event (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Undo_Feature_and_Fire_Undo_Post-Notify_Event_Example_CSharp.htm)

## See Also

- `IModelDoc2.ClearUndoList`
- `IModelDoc2.EditRedo2`
- `IModelDoc2.SketchUndo`
- `IModelDocExtension.FinishRecordingUndoObject`
- `IModelDocExtension.StartRecordingUndoObject`
- `DAssemblyDocEvents_UndoPostNotifyEventHandler`
- `DDrawingDocEvents_UndoPostNotifyEventHandler`
- `DPartDocEvents_UndoPostNotifyEventHandler`
