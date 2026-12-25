---
type: method
interface: IFeatureManager
member: InsertDeleteHoleForSurface
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features]
---

# IFeatureManager.InsertDeleteHoleForSurface

Inserts a Delete Hole feature for one or more selected hole edges on a surface.

## Signature

```csharp
Feature InsertDeleteHoleForSurface()
```

## Return Value

IFeature

## Remarks

Before calling this method, call IModelDocExtension::SelectByID2 to select the hole edges to remove from the surface.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
