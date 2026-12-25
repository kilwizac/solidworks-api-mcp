---
type: method
interface: IFeature
member: GetNameForSelection
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features, selections]
---

# IFeature.GetNameForSelection

Gets the selected feature's type and name.

## Signature

```csharp
System.String GetNameForSelection(out System.String Type)
```

## Parameters

- `Type` (System.String): Type of feature as defined in swSelectType_e

## Return Value

Name of feature

## Remarks

Call this method before calling IModelDocExtension::SelectByID2 to get the type and name to pass to that method.

NOTE: IFeature::GetTypeName, IFeature::GetTypeName2, and IFeature::Name do not return the type and name required by IModelDocExtension::SelectByID2.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get Feature Type and Name (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Type_and_Name_of_Feature_Example_CSharp.htm)
- [Get Feature Type and Name (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Feature_Type_and_Name_Example_VBNET.htm)
- [Get Feature Type and Name (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Feature_Type_and_Name_Example_VB.htm)
- [Get Selections for Reference Axis Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selections_for_Reference_Axis_Feature_Example_CSharp.htm)
- [Get Selections for Reference Axis Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selections_for_Reference_Axis_Feature_Example_VBNET.htm)
- [Get Selections for Reference Axis Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selections_for_Reference_Axis_Feature_Example_VB.htm)

## See Also

- `IFeatureStatistics.FeatureTypes`
- `IFeatureStatistics.FeatureNames`
- `ISelectionMgr.GetSelectedObject6`
- `ISelectionMgr.GetSelectionSpecification`
- `ISelectionMgr.GetSelectByIdSpecification`
