---
type: method
interface: IAssemblyDoc
member: GetFeatureScopeCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [assemblies, core, features, ui]
---

# IAssemblyDoc.GetFeatureScopeCount

Gets the number of components affected by this feature.

## Signature

```csharp
System.Int32 GetFeatureScopeCount(Feature FeatureIn)
```

## Parameters

- `FeatureIn` (Feature): IFeature

## Return Value

Number of components affected by this feature

## Remarks

Call this method before calling IAssemblyDoc::IGetFeatureScope.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IAssemblyDoc.UpdateFeatureScope`
- `IAssemblyDoc.RemoveFromFeatureScope`
- `IAssemblyDoc.IGetFeatureScope`
- `IAssemblyDoc.GetFeatureScope`
- `IAssemblyDoc.AddToFeatureScope`
