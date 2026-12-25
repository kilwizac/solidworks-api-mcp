---
type: method
interface: IFeatureManager
member: FeatureSketchDrivenPattern
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2003 SP4
categories: [features, sketches]
---

# IFeatureManager.FeatureSketchDrivenPattern

Obsolete. See IFeatureManager::CreateFeature and the Remarks in ISketchPatternFeatureData.

## Signature

```csharp
Feature FeatureSketchDrivenPattern(System.Boolean UseCentroid, System.Boolean BGeomPatt)
```

## Parameters

- `UseCentroid` (System.Boolean): True to use a centroid as the reference point, false to not
- `BGeomPatt` (System.Boolean): True to pattern using only the feature geometry, false to pattern each instance

## Return Value

Pointer to the IFeature object

## Remarks

Before calling this method, select the required entities using the proper selection marks:
- features = 4
- points = 32
- sketches = 64
- faces = 128
- bodies = 256

See IModelDocExtension::SelectByID2 for details about selecting input entities. See the SOLIDWORKS Help for more information about sketch-driven patterns.

## Availability

SOLIDWORKS 2003 SP4, Revision Number 11.4
