---
type: property
interface: IExtrudeFeatureData2
member: NormalCut
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features]
readonly: false
---

# IExtrudeFeatureData2.NormalCut

Gets or sets whether the cut is created normal to the thickness of the sheet metal part.

## Signature

```csharp
System.Boolean NormalCut {get; set;}
```

## Return Value

True if the cut is created normal to the thickness of the sheet metal part, false if not

## Remarks

To optimize the geometry of the normal cut in the sheet metal part, set IExtrudeFeatureData2::OptimizeGeometry to true.

## Availability

SOLIDWORKS 2017 FCS, Revision 25.0

## Examples

- [Create Cut Extrude in Sheet Metal Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Cut_Extrude_in_Sheet_Metal_Part_Example_CSharp.htm)
- [Create Cut Extrude in Sheet Metal Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Cut_Extrude_in_Sheet_Metal_Part_Example_VBNET.htm)
- [Create Cut Extrude in Sheet Metal Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Cut_Extrude_in_Sheet_Metal_Part_Example_VB.htm)
