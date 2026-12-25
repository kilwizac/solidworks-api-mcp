---
type: method
interface: IExtrudeFeatureData2
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, selections]
---

# IExtrudeFeatureData2.ReleaseSelectionAccess

Releases access to the selections used to define the extrude feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IExtrudeFeatureData2::AccessSelections or IExtrudeFeatureData2::IAccessSelections puts the model into a rollback state to allow access to the selections that define this feature. Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Extruded Thin Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Extruded_Thin_Feature_Example_VB.htm)
- [Determine if Sketch Contour or Sketch Region (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Determine_if_Sketch_Contour_or_Sketch_Region_Example_VB.htm)
- [Create Extrude Feature Using Sketch Contours (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Extrude_Feature_Using_Sketch_Contours_Example_CSharp.htm)
- [Create Extrude Feature Using Sketch Contours (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Extrude_Feature_Using_Sketch_Contours_Example_VBNET.htm)
- [Create Extrude Feature Using Sketch Contours (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Extrude_Feature_Using_Sketch_Contours_Example_VB.htm)
