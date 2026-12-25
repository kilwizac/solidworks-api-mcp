---
type: property
interface: IModelView
member: FrameState
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
readonly: false
---

# IModelView.FrameState

Gets or sets the window state (minimum, maximum, or normal) for the frame of the document window that contains the model view in the SOLIDWORKS client area.

## Signature

```csharp
System.Int32 FrameState {get; set;}
```

## Return Value

Window state as defined in swWindowState_e

## Examples

- [Position Document Window (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Position_a_Document_Window_Example_VB.htm)
- [Create Hidden Undo Object (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Multiple_Undo_Command_Example_VB.htm)
- [Create Hidden Undo Object (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Multiple_Undo_Command_Example_VBNET.htm)
- [Create Hidden Undo Object (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Multiple_Undo_Command_Example_CSharp.htm)

## See Also

- `IModelView.FrameHeight`
- `IModelView.FrameLeft`
- `IModelView.FrameTop`
- `IModelView.FrameWidth`
