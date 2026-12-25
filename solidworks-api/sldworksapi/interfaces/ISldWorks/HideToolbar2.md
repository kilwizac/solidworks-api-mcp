---
type: method
interface: ISldWorks
member: HideToolbar2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# ISldWorks.HideToolbar2

Hides a toolbar created with ISldWorks::AddToolbar5.

## Signature

```csharp
System.Boolean HideToolbar2(System.Int32 Cookie, System.Int32 ToolbarId)
```

## Parameters

- `Cookie` (System.Int32): Identifier of toolbar; this is the same Cookie you specified in ISwAddin::ConnectToSW
- `ToolbarId` (System.Int32): ID of the toolbar as defined in swToolbar_e

## Return Value

True if toolbar is hidden, false if not

## Remarks

For information about using this method with the ISwAddin object, see Using ISwAddin to Create a SOLIDWORKS Add-in.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISldWorks.AddToolbarCommand2`
- `ISldWorks.DragToolbarButton`
- `ISldWorks.GetToolbarDock2`
- `ISldWorks.GetToolbarState2`
- `ISldWorks.RemoveToolbar2`
- `ISldWorks.SetToolbarDock2`
