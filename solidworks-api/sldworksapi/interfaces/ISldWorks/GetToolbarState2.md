---
type: method
interface: ISldWorks
member: GetToolbarState2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# ISldWorks.GetToolbarState2

Gets the state of the toolbar.

## Signature

```csharp
System.Boolean GetToolbarState2(System.Int32 Cookie, System.Int32 ToolbarId, System.Int32 ToolbarState)
```

## Parameters

- `Cookie` (System.Int32): Identifier of toolbar; this is the same Cookie you specified in ISwAddin::ConnectToSW
- `ToolbarId` (System.Int32): ID of the toolbar as defined in swToolbar_e
- `ToolbarState` (System.Int32): Toolbar state to query as defined in swToolbarStates_e

## Return Value

True or false based on the value specified in ToolbarState

## Remarks

For information about using this method with the ISwAddin object, see Using ISwAddin to Create a SOLIDWORKS Add-in.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISldWorks.AddToolbar4`
- `ISldWorks.AddToolbarCommand2`
- `ISldWorks.DragToolbarButton`
- `ISldWorks.GetToolbarDock2`
- `ISldWorks.HideToolbar2`
- `ISldWorks.RemoveToolbar2`
- `ISldWorks.SetToolbarDock2`
