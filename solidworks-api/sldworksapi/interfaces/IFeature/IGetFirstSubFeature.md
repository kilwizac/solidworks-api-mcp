---
type: method
interface: IFeature
member: IGetFirstSubFeature
returns: Feature
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# IFeature.IGetFirstSubFeature

Gets the first sub-feature that belongs to this feature.

## Signature

```csharp
Feature IGetFirstSubFeature()
```

## Return Value

Pointer the first sub-feature of this feature

## Remarks

If no sub-features exist for this feature, then this method returns NULL.

## Examples

- [Get Sketches (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketches_Example_CPlusPlus_COM.htm)

## See Also

- `IFeature.GetFirstSubFeature`
- `IFeature.GetNextFeature`
- `IFeature.GetNextSubFeature`
- `IFeature.IGetNextFeature`
- `IFeature.IGetNextSubFeature`
- `IFeature.MakeSubFeature`
- `IComponent2.FirstFeature`
- `IModelDoc2.FirstFeature`
- `IModelDoc2.IFirstFeature`
- `IPartDoc.FirstFeature`
- `IPartDoc.IFirstFeature`
