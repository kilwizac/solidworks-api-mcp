---
type: method
interface: IModelDoc2
member: FeatureChamfer
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, features, ui]
---

# IModelDoc2.FeatureChamfer

Creates a chamfer feature.

## Signature

```csharp
void FeatureChamfer(System.Double Width, System.Double Angle, System.Boolean Flip)
```

## Parameters

- `Width` (System.Double): Width of the chamfer in meters
- `Angle` (System.Double): Angle of the chamfer
- `Flip` (System.Boolean):

  - 0 if angle is to be measured from the right face
  - 1 if angle is to be measured from the left face

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IChamferFeatureData2`
