---
type: method
interface: ITablePatternFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features, selections]
---

# ITablePatternFeatureData.ReleaseSelectionAccess

Releases access to the selections that created this table-driven pattern feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ITablePatternFeatureData::AccessSelections and ITablePatternFeatureData::IAccessSelections2 put the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Get Table-driven Pattern Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Table-driven_Pattern_Properties_Example_VB.htm)
- [Get Points of Repeating Elements in Table-driven Pattern (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Points_of_Repeating_Elements_in_Table-driven_Pattern_Example_CSharp.htm)
- [Get Points of Repeating Elements in Table-driven Pattern (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Points_of_Repeating_Elements_in_Table-driven_Pattern_Example_VBNET.htm)
- [Get Points of Repeating Elements in Table-driven Pattern (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Points_of_Repeating_Elements_in_Table-driven_Pattern_Example_VB.htm)
