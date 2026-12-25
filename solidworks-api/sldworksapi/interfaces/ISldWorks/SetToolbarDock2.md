---
type: method
interface: ISldWorks
member: SetToolbarDock2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# ISldWorks.SetToolbarDock2

Sets the docking state of the toolbar.

## Signature

```csharp
System.Boolean SetToolbarDock2(System.Int32 Cookie, System.Int32 ToolbarId, System.Int32 DockingState)
```

## Parameters

- `Cookie` (System.Int32): Identifier of toolbar; this is the same cookie you specified in ISwAddin::ConnectToSW
- `ToolbarId` (System.Int32): ID of the toolbar as defined in swToolbar_e
- `DockingState` (System.Int32): Docking state of the toolbar as defined in swToolbarDockStatePosition_e

## Return Value

True if the docking state of the toolbar is set, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISldWorks.AddToolbar4`
- `ISldWorks.AddToolbarCommand2`
- `ISldWorks.GetToolbarDock2`
- `ISldWorks.GetToolbarState2`
- `ISldWorks.HideToolbar2`
- `ISldWorks.DragToolbarButton`
