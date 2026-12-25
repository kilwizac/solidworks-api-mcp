---
type: method
interface: IModelDoc2
member: FeatureCurvePattern
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, features, ui]
---

# IModelDoc2.FeatureCurvePattern

Obsolete. See IFeatureManager::CreateFeature and the Remarks of ICurveDrivenPatternFeatureData.

## Signature

```csharp
void FeatureCurvePattern(System.Int32 Num1, System.Double Spacing1, System.Int32 Num2, System.Double Spacing2, System.Boolean FlipDir1, System.Boolean FlipDir2, System.Boolean EqualSpacing1, System.Boolean EqualSpacing2, System.Boolean UseCentroid, System.Boolean AlignToSeed, System.Boolean OffsetCurve, System.Boolean PatternSeedOnly)
```

## Parameters

- `Num1` (System.Int32): Number of instances in the first direction, including the original
- `Spacing1` (System.Double): Spacing in radians
- `Num2` (System.Int32): Number of instances in the second direction
- `Spacing2` (System.Double): Spacing in radians
- `FlipDir1` (System.Boolean): True flips the direction of the first direction, false does not
- `FlipDir2` (System.Boolean): True flips the direction of the second direction, false does not
- `EqualSpacing1` (System.Boolean): True uses equal spacing between instances in the first direction, false does not
- `EqualSpacing2` (System.Boolean): True uses equal spacing between instances in the second direction, false does not
- `UseCentroid` (System.Boolean): True uses the centroid as reference point, false does not
- `AlignToSeed` (System.Boolean): True aligns the new objects with the seed feature, false does not
- `OffsetCurve` (System.Boolean): True offsets the curve, false transforms it
- `PatternSeedOnly` (System.Boolean): True uses only the seed feature in the second direction, false does not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
