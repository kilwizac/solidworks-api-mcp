---
type: method
interface: IView
member: SetMirrorViewOrientation
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [drawings, ui]
---

# IView.SetMirrorViewOrientation

Sets whether to mirror this view.

## Signature

```csharp
System.Boolean SetMirrorViewOrientation(System.Boolean BSetIsMirrorView, System.Int32 BMirrorVieworientation)
```

## Parameters

- `BSetIsMirrorView` (System.Boolean): True to mirror the view, false to not
- `BMirrorVieworientation` (System.Int32): Orientation of the mirror view as defined in swMirrorViewPositions_e

## Return Value

True if the method executed successfully, false if not

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Mirror View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Mirror_View_Example_CSharp.htm)
- [Mirror View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Mirror_View_Example_VBNET.htm)
- [Mirror View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Mirror_View_Example_VB.htm)

## See Also

- `IView.GetMirrorViewOrientation`
