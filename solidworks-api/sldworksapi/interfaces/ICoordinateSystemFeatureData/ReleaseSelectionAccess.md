---
type: method
interface: ICoordinateSystemFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features, selections]
---

# ICoordinateSystemFeatureData.ReleaseSelectionAccess

Releases access to selections that describe this coordinate system feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ICoordinateSystemFeatureData::AccessSelections and ICoordinateSystemFeatureData::IAccessSelections puts the model into a rollback state to allow access to the selections that define the coordinate system feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Create Coordinate System Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Coordinate_System_Feature_Example_VB.htm)
- [Insert Coordinate System Feature at Center of Mass (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Coordinate_System_Feature_at_Center_of_Mass_Example_VB.htm)
- [Get Points of Repeating Elements in Table-driven Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Points_of_Repeating_Elements_in_Table-driven_Pattern_Example_CSharp.htm)
- [Get Points of Repeating Elements in Table-driven Pattern (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Points_of_Repeating_Elements_in_Table-driven_Pattern_Example_VBNET.htm)
- [Get Points of Repeating Elements in Table-driven Pattern (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Points_of_Repeating_Elements_in_Table-driven_Pattern_Example_VB.htm)
