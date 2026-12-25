---
type: method
interface: IView
member: GetMirrorViewOrientation
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [drawings, ui]
---

# IView.GetMirrorViewOrientation

Gets whether this view is mirrored.

## Signature

```csharp
System.Boolean GetMirrorViewOrientation(out System.Boolean BIsMirrorView, out System.Int32 LMirrorViewOrientation)
```

## Parameters

- `BIsMirrorView` (System.Boolean): True if the view is mirrored, false if not
- `LMirrorViewOrientation` (System.Int32): Orientation of the mirror view as defined in swMirrorViewPositions_e

## Return Value

True if the method executed successfully, false if not

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Mirror View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Mirror_View_Example_CSharp.htm)
- [Mirror View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Mirror_View_Example_VBNET.htm)
- [Mirror View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Mirror_View_Example_VB.htm)

## See Also

- `IView.SetMirrorViewOrientation`
