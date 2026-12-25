---
type: method
interface: IModelDoc2
member: InsertRib2
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.InsertRib2

Obsolete. Superseded by IFeatureManager::InsertRib.

## Signature

```csharp
void InsertRib2(System.Boolean Is2Sided, System.Boolean ReverseThicknessDir, System.Double Thickness, System.Int32 ReferenceEdgeIndex, System.Boolean ReverseMaterialDir, System.Boolean IsDrafted, System.Boolean DraftOutward, System.Double DraftAngle, System.Boolean IsNormToSketch)
```

## Parameters

- `Is2Sided` (System.Boolean): True if the rib is double-sided rib, false if the rib is single sided; a double-sided rib thickens on both sides of the sketch
- `ReverseThicknessDir` (System.Boolean): For single-sided ribs, the direction thickened is the opposite side of the sketch normal
- `Thickness` (System.Double): Rib thickness
- `ReferenceEdgeIndex` (System.Int32): Edge in the sketch to us to determine the material direction and for draft reference; when the rib is drafted, the mid point of this edge maintains the thickness value; other points on the rib may have a different thickness due to the draft
- `ReverseMaterialDir` (System.Boolean): Which direction the rib has material; it is on one side or the order side of the reference edge base on this flag
- `IsDrafted` (System.Boolean): True if the rib is drafted, false if not
- `DraftOutward` (System.Boolean): True to draft outwards, false to not
- `DraftAngle` (System.Double): Draft angle to apply to the rib
- `IsNormToSketch` (System.Boolean): True if the rib is normal to the sketch, false if the rib is parallel to the sketch

## Remarks

This method supports multibody parts. You must select the input body by calling IModelDocExtension::SelectByID2 and setting its Mark argument to 1 before calling this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
