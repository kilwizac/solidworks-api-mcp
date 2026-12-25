---
type: method
interface: ISldWorks
member: DragToolbarButtonFromCommandID
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP4
categories: [core, documents, ui]
---

# ISldWorks.DragToolbarButtonFromCommandID

Copies a button to a toolbar using a command ID.

## Signature

```csharp
System.Int32 DragToolbarButtonFromCommandID(System.Int32 CommandID, System.Int32 TargetToolbar, System.Int32 TargetIndex)
```

## Parameters

- `CommandID` (System.Int32): Command ID as defined by swCommands_e
- `TargetToolbar` (System.Int32): Toolbar as defined by swToolbar_e or if a CommandGroup toolbar, use ICommandGroup::ToolbarId
- `TargetIndex` (System.Int32): 0-based index of the toolbar button on the native SOLIDWORKS toolbar or CommandGroup toolbar

## Return Value

Index of the toolbar or -1 if the button is not added

## Availability

SOLIDWORKS 2008 SP4, Revision Number 16.4

## See Also

- `ISldWorks.DragToolbarButton`
- `ISldWorks.AddToolbar4`
- `ISldWorks.AddToolbarCommand2`
- `ISldWorks.GetLastToolbarID`
- `ISldWorks.GetToolbarDock2`
- `ISldWorks.GetToolbarState2`
- `ISldWorks.HideToolbar2`
- `ISldWorks.RemoveToolbar2`
- `ISldWorks.SetToolbarDock2`
