---
type: method
interface: IFace2
member: GetPatternSeedFeature
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, features, geometry]
---

# IFace2.GetPatternSeedFeature

Gets the seed feature of a pattern.

## Signature

```csharp
System.Object GetPatternSeedFeature()
```

## Return Value

Seed feature of the current face; if the face does not belong to a pattern, this method returns NULL

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFace2.IGetPatternSeedFeature`
- `IModelDoc2.EditSeedFeat`
