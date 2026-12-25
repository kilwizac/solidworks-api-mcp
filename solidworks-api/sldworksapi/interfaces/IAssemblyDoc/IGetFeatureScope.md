---
type: method
interface: IAssemblyDoc
member: IGetFeatureScope
returns: Component2
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [assemblies, core, features, ui]
---

# IAssemblyDoc.IGetFeatureScope

Gets the components affected by this feature.

## Signature

```csharp
Component2 IGetFeatureScope(Feature FeatureIn, System.Int32 NumComponents)
```

## Parameters

- `FeatureIn` (Feature): IFeature
- `NumComponents` (System.Int32): Number of components affected by this feature

## Return Value

Array of components of size NumComponents

## Remarks

Feature scope information is only provided if the assembly is opened in its own window.

COM users must call IAssemblyDoc::GetFeatureScopeCount before calling this method.

This method gets both the components affected and potentially affected by this feature. Thus, not all of the components in this list are necessarily affected by this feature.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IAssemblyDoc.GetFeatureScope`
- `IAssemblyDoc.AddToFeatureScope`
- `IAssemblyDoc.GetFeatureScopeCount`
- `IAssemblyDoc.UpdateFeatureScope`
