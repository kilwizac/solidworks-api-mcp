---
type: method
interface: IFeature
member: IGetChildCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [features]
---

# IFeature.IGetChildCount

Gets the number of child features that belong to this feature.

## Signature

```csharp
System.Int32 IGetChildCount()
```

## Return Value

Number of direct children belonging to this feature

## Remarks

Call this method before calling IFeature::IGetChildren to determine the size of the array.

This method gets the number of direct children belonging to this feature, not including children of children.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IFeature.GetChildren`
- `IFeature.IGetParents`
- `IFeature.GetParents`
- `IFeature.IGetParentCount`
