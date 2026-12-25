---
type: method
interface: IFeature
member: GetParents
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [features]
---

# IFeature.GetParents

Gets the parent features for this feature.

## Signature

```csharp
System.Object GetParents()
```

## Return Value

Array pointers to the parent features

## Remarks

This method gets only the direct parents of this feature. It does not get parents of parents.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Get Parent Feature Using Collections (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Find_Parent_Feature_using_Collections_Example_VB.htm)
- [Get Parent-Child Relationship for Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Parent-Child_Relationship_for_Component_Example_VB.htm)
- [Get Plane Where Sketch Was Created (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Plane_on_which_Sketch_Created_Example_VB.htm)

## See Also

- `IFeature.GetChildren`
- `IFeature.GetOwnerFeature`
- `IFeature.IGetChildCount`
- `IFeature.IGetChildren`
- `IFeature.IGetParents`
- `IFeature.IGetParentCount`
