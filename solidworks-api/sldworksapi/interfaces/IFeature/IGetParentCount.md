---
type: method
interface: IFeature
member: IGetParentCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [features]
---

# IFeature.IGetParentCount

Gets the number of parent features for this feature.

## Signature

```csharp
System.Int32 IGetParentCount()
```

## Return Value

Number of direct parents for this feature

## Remarks

Call this method before calling IFeature::IGetParents to determine the size of the array.

This method gets the number of direct parents for this feature, not including parents of parents.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Get Parent Features (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Parent_Features_Example_CPlusPlus_COM.htm)

## See Also

- `IFeature.GetChildren`
- `IFeature.GetOwnerFeature`
- `IFeature.GetParents`
- `IFeature.IGetChildCount`
- `IFeature.IGetChildren`
