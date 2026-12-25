---
type: method
interface: IRefAxisFeatureData
member: GetSelections
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features, selections]
---

# IRefAxisFeatureData.GetSelections

Gets the selected entities for this reference axis feature.

## Signature

```csharp
System.Object GetSelections(out System.Object EntitiesTypeVar)
```

## Parameters

- `EntitiesTypeVar` (System.Object): Array of the types of selected entities for this reference axis feature as defined by swSelectType_e

## Return Value

Array of the selected entities

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Selections for Reference Axis Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selections_for_Reference_Axis_Feature_Example_CSharp.htm)
- [Get Selections for Reference Axis Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selections_for_Reference_Axis_Feature_Example_VBNET.htm)
- [Get Selections for Reference Axis Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selections_for_Reference_Axis_Feature_Example_VB.htm)

## See Also

- `IRefAxisFeatureData.IGetSelections`
- `IRefAxisFeatureData.GetSelectionsCount`
- `IRefAxisFeatureData.ISetSelections`
- `IRefAxisFeatureData.SetSelections`
