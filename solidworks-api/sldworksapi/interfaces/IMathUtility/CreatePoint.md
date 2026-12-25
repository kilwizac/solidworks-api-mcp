---
type: method
interface: IMathUtility
member: CreatePoint
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathUtility.CreatePoint

Creates a new math point.

## Signature

```csharp
System.Object CreatePoint(System.Object ArrayDataIn)
```

## Parameters

- `ArrayDataIn` (System.Object): Array of doubles representing the coordinates (x,y,z) of the point

## Return Value

Newly created IMathPoint object or null if the operation fails

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Dimension Edge in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Dimension_Edge_in_Drawing_Example_VB.htm)
- [Get Names of Sketch Segments (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Sketch_Segments_Example_VB.htm)
- [Transform Sketch to Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Transform_Sketch_to_Model_Example_VB.htm)
- [Zoom to Region (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Zoom_to_Region_Example_VB.htm)
- [Create a Callout Independent of a Selection (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_VB.htm)
- [Create a Callout Independent of a Selection (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_CSharp.htm)
- [Create a Callout Independent of a Selection (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_a_Callout_Independent_of_a_Selection_Example_VBNET.htm)

## See Also

- `IMathUtility.ICreatePoint`
