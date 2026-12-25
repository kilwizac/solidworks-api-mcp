---
type: method
interface: IView3D
member: Get3DViewAnnotationTextScale
returns: void
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions, drawings, ui]
---

# IView3D.Get3DViewAnnotationTextScale

Gets the annotation text scale for this 3D View.

## Signature

```csharp
void Get3DViewAnnotationTextScale(out System.Double Scale1, out System.Double Scale2)
```

## Parameters

- `Scale1` (System.Double): Numerator of the scale ratio (n:n)
- `Scale2` (System.Double): Denominator of the scale ratio (n:n)

## Remarks

This method gets the Text scale on the Annotation Properties dialog that appears when you RMB on the Annotations folder in the FeatureManager design tree.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
