---
type: method
interface: IFeature
member: IGetNextSubFeature
returns: Feature
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# IFeature.IGetNextSubFeature

Gets the next sub-feature from the owner of this sub-feature.

## Signature

```csharp
Feature IGetNextSubFeature()
```

## Return Value

Pointer the next sub-feature

## Remarks

If no sub-feature exists, then this method returns NULL.

## Examples

- [Get Sketches (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketches_Example_CPlusPlus_COM.htm)

## See Also

- `IFeature.GetFirstSubFeature`
- `IFeature.GetNextFeature`
- `IFeature.GetNextSubFeature`
- `IFeature.IGetFirstSubFeature`
- `IFeature.IGetNextFeature`
- `IFeature.MakeSubFeature`
- `IComponent2.FirstFeature`
- `IModelDoc2.FirstFeature`
- `IModelDoc2.IFirstFeature`
- `IPartDoc.FirstFeature`
- `IPartDoc.IFirstFeature`
