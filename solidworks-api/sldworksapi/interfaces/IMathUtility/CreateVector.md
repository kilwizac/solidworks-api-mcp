---
type: method
interface: IMathUtility
member: CreateVector
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathUtility.CreateVector

Creates a math vector.

## Signature

```csharp
System.Object CreateVector(System.Object ArrayDataIn)
```

## Parameters

- `ArrayDataIn` (System.Object): Array of doubles representing the x,y,z components of the vector

## Return Value

Newly created math vector or NULL if the operation fails

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Create Temporary Extruded Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Temporary_Extruded_Body_Example_VB.htm)
- [Get Angle of Hole Not Normal to a Face (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Angle_of_Hole_Not_Normal_to_a_Face_Example_VB.htm)
- [Locate Apex of Conical Face (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Locate_Apex_of_Conical_Face_Example_VB.htm)
- [Create Drag Arrow Manipulator (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Drag_Arrow_Manipulator_Example_CSharp.htm)
- [Create Drag Arrow Manipulator (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Drag_Arrow_Manipulator_Example_VBNET.htm)
- [Create Drag Arrow Manipulator (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Drag_Arrow_Manipulator_Example_VB.htm)

## See Also

- `IMathUtility.ICreateVector`
