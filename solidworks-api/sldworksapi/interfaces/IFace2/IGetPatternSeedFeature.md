---
type: method
interface: IFace2
member: IGetPatternSeedFeature
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, features, geometry]
---

# IFace2.IGetPatternSeedFeature

Gets the seed feature of a pattern.

## Signature

```csharp
Feature IGetPatternSeedFeature()
```

## Return Value

Seed feature of the current face; if the face does not belong to a pattern, this method returns NULL

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFace2.GetPatternSeedFeature`
- `IModelDoc2.EditSeedFeat`
