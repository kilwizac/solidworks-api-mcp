---
type: method
interface: IModelDoc2
member: InsertSheetMetalJog
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.InsertSheetMetalJog

Inserts a sheet metal jog in the current model document.

## Signature

```csharp
void InsertSheetMetalJog(System.Double Angle, System.Double Radius, System.Double OffsetDist, System.Boolean FlipDir, System.Boolean FixProjLen, System.Int16 DimPos, System.Int16 BendPos)
```

## Parameters

- `Angle` (System.Double): Jog angle
- `Radius` (System.Double): Jog radius
- `OffsetDist` (System.Double): Offset distance
- `FlipDir` (System.Boolean): True flips the jog direction, false does not
- `FixProjLen` (System.Boolean): True fixes the projected length, false does not
- `DimPos` (System.Int16): Dimension position
- `BendPos` (System.Int16): Bend position

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IJogFeatureData`
