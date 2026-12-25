---
type: method
interface: IModelDoc2
member: SketchChamfer
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.SketchChamfer

Obsolete. Superseded by ISketchManager::CreateChamfer.

## Signature

```csharp
void SketchChamfer(System.Double AngleORdist, System.Double Dist1, System.Int32 Options)
```

## Parameters

- `AngleORdist` (System.Double): Angle of the chamfer if using the Angle-Distance option or the distance of the second distance if using the Distance-Distance option
- `Dist1` (System.Double): Distance of the chamfer
- `Options` (System.Int32):

  0 = Angle - Distance Chamfer

  1 = Distance - Distance Chamfer

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
