---
type: property
interface: IBomFeature
member: FollowAssemblyOrder2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP2
categories: [assemblies, drawings, features]
readonly: false
---

# IBomFeature.FollowAssemblyOrder2

Gets or sets whether the order of the item numbers in the BOM follows the order in which the assembly appears in the FeatureManager design tree.

## Signature

```csharp
System.Boolean FollowAssemblyOrder2 {get; set;}
```

## Return Value

True for the item numbers in the BOM to follow the order in which the assembly appears in the FeatureManager design tree, false to not

## Availability

SOLIDWORKS 2005 SP2, Revision Number 13

## See Also

- `IBomFeature.KeepCurrentItemNumbers`
