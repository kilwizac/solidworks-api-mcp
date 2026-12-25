---
type: method
interface: IFeature
member: IGetChildren
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [features]
---

# IFeature.IGetChildren

Gets the child features belonging to this feature.

## Signature

```csharp
Feature IGetChildren()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of features

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

This method gets the direct children of this feature. It does not get children of children.

To determine the size of the array, call IFeature::IGetChildCount before calling this method.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IFeature.GetChildren`
- `IFeature.GetParents`
- `IFeature.IGetParents`
- `IFeature.IGetParentCount`
