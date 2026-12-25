---
type: method
interface: IExtrudeFeatureData2
member: AccessSelections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, selections]
---

# IExtrudeFeatureData2.AccessSelections

Gains access to the selections used to define the extrusion feature.

## Signature

```csharp
System.Boolean AccessSelections(System.Object TopDoc, System.Object Component)
```

## Parameters

- `TopDoc` (System.Object): Top-level document (see Remarks)
- `Component` (System.Object): Component in which the feature is to be modified (see Remarks)

## Return Value

True if the selections were accessed successfully, false if not

## Remarks

| To modify a feature in a... | Then... |
|---|---|
| Part | TopDoc argument is the IModelDoc2 for the part; Component argument is NULL |
| Assembly | TopDoc is the IModelDoc2 object for the assembly; Component argument is the IComponent2 object in which the feature is to be modified |

This method puts the model into a rollback state to allow access to the selections that define this feature. You must use either of the following methods to restore the rollback state:
- IFeature::ModifyDefinition if you modified the feature
- IExtrudeFeatureData2::ReleaseSelectionAccess if you did not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Determine If Sketch Contour or Sketch Region (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Determine_if_Sketch_Contour_or_Sketch_Region_Example_VB.htm)
- [Create Extrude Feature Using Sketch Contours (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Extrude_Feature_Using_Sketch_Contours_Example_CSharp.htm)
- [Create Extrude Feature Using Sketch Contours (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Extrude_Feature_Using_Sketch_Contours_Example_VBNET.htm)
- [Create Extrude Feature Using Sketch Contours (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Extrude_Feature_Using_Sketch_Contours_Example_VB.htm)

## See Also

- `IExtrudeFeatureData2.IAccessSelections`
