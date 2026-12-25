---
type: method
interface: IAssemblyDoc
member: GetFeatureScope
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [assemblies, core, features, ui]
---

# IAssemblyDoc.GetFeatureScope

Gets the components affected by this feature.

## Signature

```csharp
System.Object GetFeatureScope(Feature FeatureIn)
```

## Parameters

- `FeatureIn` (Feature): IFeature

## Return Value

Array of components affected by this feature

## Remarks

Feature scope information is only provided if the assembly is opened in its own window.

This method gets both the components affected and potentially affected by this feature. Thus, not all of the components in this list are necessarily affected by this feature.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IAssemblyDoc.IGetFeatureScope`
- `IAssemblyDoc.AddToFeatureScope`
- `IAssemblyDoc.GetFeatureScopeCount`
- `IAssemblyDoc.UpdateFeatureScope`
