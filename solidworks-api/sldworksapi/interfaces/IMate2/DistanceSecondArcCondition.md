---
type: property
interface: IMate2
member: DistanceSecondArcCondition
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies]
readonly: true
---

# IMate2.DistanceSecondArcCondition

Gets the the second arc condition of this distance mate between cylindrical components.

## Signature

```csharp
System.Int32 DistanceSecondArcCondition {get;}
```

## Return Value

Arc condition as defined by swDistanceMateArcConditions_e

## Remarks

This property is valid only for distance mates between:
- two cylindrical faces

- or -

- one cylindrical face and one axis.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Add and Edit Distance Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Edit_Distance_Mate_Example_VB.htm)
- [Add and Edit Distance Mate (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Edit_Distance_Mate_Example_VBNET.htm)
- [Add and Edit Distance Mate (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Edit_Distance_Mate_Example_CSharp.htm)

## See Also

- `IMate2.DistanceFirstArcCondition`
- `IAssemblyDoc.AddDistanceMate`
- `IAssemblyDoc.EditDistanceMate`
