---
type: method
interface: ISldWorks
member: GetToolbarDock2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# ISldWorks.GetToolbarDock2

Gets the docking state of the toolbar.

## Signature

```csharp
System.Int32 GetToolbarDock2(System.Int32 Cookie, System.Int32 ToolbarId)
```

## Parameters

- `Cookie` (System.Int32): Identifier of toolbar; this is the same Cookie you specified in ISwAddin::ConnectToSW
- `ToolbarId` (System.Int32): ID of the toolbar as defined in swToolbar_e

## Return Value

Docking state of the toolbar as defined in swToolbarDockStatePosition_e

## Remarks

For information about using this method with the ISwAddin object, see Using ISwAddin to Create a SOLIDWORKS Add-in.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISldWorks.AddToolbar4`
- `ISldWorks.AddToolbarCommand2`
- `ISldWorks.DragToolbarButton`
- `ISldWorks.GetToolbarState2`
- `ISldWorks.HideToolbar2`
- `ISldWorks.RemoveToolbar2`
- `ISldWorks.SetToolbarDock2`
