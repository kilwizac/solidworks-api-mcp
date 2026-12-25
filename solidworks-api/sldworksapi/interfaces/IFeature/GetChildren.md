---
type: method
interface: IFeature
member: GetChildren
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [features]
---

# IFeature.GetChildren

Gets the child features belonging to this feature.

## Signature

```csharp
System.Object GetChildren()
```

## Return Value

Array of child features

## Remarks

This method gets the direct children of this feature. It does not get children of children.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Get Parent-Child Relationship for Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Parent-Child_Relationship_for_Component_Example_VB.htm)

## See Also

- `IFeature.IGetChildCount`
- `IFeature.IGetChildren`
- `IFeature.GetParents`
- `IFeature.IGetParents`
- `IFeature.IGetParentCount`
